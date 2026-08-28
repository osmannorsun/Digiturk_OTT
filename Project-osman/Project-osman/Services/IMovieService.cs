using Project_osman.DTOs;
namespace Project_osman.Services
{
    // Film iş mantığı sözleşmesi: sayfalama, arama, türe göre filtreleme ve detay getirme
    public interface IMovieService
    {
        PagedResponse<MovieSummaryDto> GetPagedSummaries(
        int pageIndex,
        int pageSize);
        PagedResponse<MovieSummaryDto> SearchMovies(
        int pageIndex,
        int pageSize,
        string? search);
        PagedResponse<MovieSummaryDto> GetByGenre(
        int pageIndex,
        int pageSize,
        int genreId);
        MovieDetailsDto? GetDetailsById(int id);
    }
}