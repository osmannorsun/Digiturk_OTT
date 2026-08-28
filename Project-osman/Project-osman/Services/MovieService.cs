using Project_osman.DTOs;
using Project_osman.Repositories;

namespace Project_osman.Services;
public class MovieService : IMovieService
{
    private readonly IMovieRepository _repository;

    // TMDB genre id'lerini arama/filtreleme sırasında kullanılacak Türkçe genre isimlerine çevirir
    private List<string> GetGenreNames(List<int> genreIds)
    {
        var genres = new Dictionary<int, string>
    {
        { 28, "aksiyon" },
        { 12, "macera" },
        { 16, "animasyon" },
        { 35, "komedi" },
        { 80, "suç" },
        { 99, "belgesel" },
        { 18, "dram" },
        { 10751, "aile" },
        { 14, "fantastik" },
        { 36, "tarih" },
        { 27, "korku" },
        { 10402, "müzik" },
        { 9648, "gizem" },
        { 10749, "romantik" },
        { 878, "bilim kurgu" },
        { 53, "gerilim" },
        { 10752, "savaş" },
        { 37, "western" }
    };

        return genreIds
            .Where(id => genres.ContainsKey(id))
            .Select(id => genres[id])
            .ToList();
    }
    public MovieService(IMovieRepository repository)
    {
        _repository = repository;
    }

    // Repository'den tüm özetleri alıp pageIndex/pageSize'a göre sayfalayarak PagedResponse üretir
    public PagedResponse<MovieSummaryDto> GetPagedSummaries(int pageIndex, int pageSize)
    {
        var allMovies = _repository.GetAllSummary();

        var totalCount = allMovies.Count;

        var pagedMovies = allMovies
            .Skip((pageIndex - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        return new PagedResponse<MovieSummaryDto>
        {
            Items = pagedMovies,
            PageIndex = pageIndex,
            PageSize = pageSize,
            TotalCount = totalCount
        };
    }
    // Arama metnini başlık, özet ve genre isimlerinde (case-insensitive) arayıp eşleşenleri sayfalar
    public PagedResponse<MovieSummaryDto> SearchMovies(
        int pageIndex,
        int pageSize,
        string? search)
    {
        var movies = _repository.GetAllSummary();

        if (!string.IsNullOrWhiteSpace(search))
        {
            search = search.Trim();

            movies = movies
                .Where(m =>
                    (!string.IsNullOrEmpty(m.Title) &&
                        m.Title.Contains(search, StringComparison.OrdinalIgnoreCase)) ||
                    (!string.IsNullOrEmpty(m.Overview) &&
                        m.Overview.Contains(search, StringComparison.OrdinalIgnoreCase)) ||
                    (m.GenreIds != null &&
                        GetGenreNames(m.GenreIds)
                            .Any(g => g.Contains(search, StringComparison.OrdinalIgnoreCase))))
                .ToList();
        }

        var totalCount = movies.Count;

        var pagedMovies = movies
            .Skip((pageIndex - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        return new PagedResponse<MovieSummaryDto>
        {
            Items = pagedMovies,
            PageIndex = pageIndex,
            PageSize = pageSize,
            TotalCount = totalCount
        };
    }

    // GenreIds listesinde verilen genreId'yi içeren filmleri filtreleyip sayfalar
    public PagedResponse<MovieSummaryDto> GetByGenre(int pageIndex, int pageSize, int genreId)
    {
        var movies = _repository.GetAllSummary()
            .Where(m => m.GenreIds != null && m.GenreIds.Contains(genreId))
            .ToList();

        var totalCount = movies.Count;

        var pagedMovies = movies
            .Skip((pageIndex - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        return new PagedResponse<MovieSummaryDto>
        {
            Items = pagedMovies,
            PageIndex = pageIndex,
            PageSize = pageSize,
            TotalCount = totalCount
        };
    }

    // Önce detay listesinde id'yi arar; bulamazsa özet listesinden bir MovieDetailsDto üretip döner (fallback)
    public MovieDetailsDto? GetDetailsById(int id)
    {
        var details = _repository.GetAllDetails().FirstOrDefault(m => m.Id == id);
        if (details != null)
        {
            return details;
        }

        var summary = _repository.GetAllSummary().FirstOrDefault(m => m.Id == id);
        if (summary == null)
        {
            return null;
        }

        return new MovieDetailsDto
        {
            Id = summary.Id,
            Title = summary.Title,
            OriginalTitle = summary.OriginalTitle,
            OriginalLanguage = summary.OriginalLanguage,
            Overview = summary.Overview,
            Popularity = summary.Popularity,
            PosterPath = summary.PosterPath,
            BackdropPath = summary.BackdropPath,
            ReleaseDate = summary.ReleaseDate,
            Adult = summary.Adult,
            Video = summary.Video,
            VoteAverage = summary.VoteAverage,
            VoteCount = summary.VoteCount,
            Genres = new List<GenreDto>(),
            ProductionCompanies = new List<ProductionCompanyDto>(),
            ProductionCountries = new List<ProductionCountryDto>(),
            SpokenLanguages = new List<SpokenLanguageDto>(),
            OriginCountry = new List<string>(),
            BelongsToCollection = null
        };
    }
}