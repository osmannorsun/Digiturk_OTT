using Project_osman.DTOs;
namespace Project_osman.Repositories
{
    // Film özet ve detay listelerini döner
    public interface IMovieRepository
    {
        List<MovieSummaryDto> GetAllSummary();
        List<MovieDetailsDto> GetAllDetails();
    }
}