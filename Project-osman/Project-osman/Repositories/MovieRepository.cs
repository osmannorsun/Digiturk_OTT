using Project_osman.DTOs;
using System.Text.Json;
namespace Project_osman.Repositories
{
    public class MovieRepository : IMovieRepository
    {
        private readonly IWebHostEnvironment env;
        private readonly string filePath;
        private static readonly JsonSerializerOptions _jsonOptions = new()
        {
            PropertyNameCaseInsensitive = true
        };
        public MovieRepository(IWebHostEnvironment env)
        {
            this.env = env;
            this.filePath = Path.Combine(
                env.ContentRootPath,
                "movies_db.json"); // Veritabanı yerine proje kökündeki JSON dosyası kullanılıyor
        }
        // movies_db.json içindeki [0].movies.results dizisini okuyup film özetlerine deserialize eder
        public List<MovieSummaryDto> GetAllSummary()
        {
            string jsonText = File.ReadAllText(filePath);
            using var document = JsonDocument.Parse(jsonText);
            var root = document.RootElement;
            var summariesElement = root[0]
                .GetProperty("movies")
                .GetProperty("results");
            return summariesElement.Deserialize<List<MovieSummaryDto>>(_jsonOptions)
                   ?? new List<MovieSummaryDto>();
        }
        // movies_db.json içindeki [1].movie_details dizisini okuyup film detaylarına deserialize eder
        public List<MovieDetailsDto> GetAllDetails()
        {
            string jsonText = File.ReadAllText(filePath);
            using var document = JsonDocument.Parse(jsonText);
            var root = document.RootElement;
            var detailsElement = root[1]
                .GetProperty("movie_details");
            return detailsElement.Deserialize<List<MovieDetailsDto>>(_jsonOptions)
                   ?? new List<MovieDetailsDto>();
        }
    }
}