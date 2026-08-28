using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Project_osman.DTOs;
using Project_osman.Services;
namespace Project_osman.Controllers
{
    [ApiController]
    [Authorize] // Bu controller'daki tüm endpoint'ler geçerli bir Bearer token ister
    public class MoviesController : ControllerBase
    {
        private readonly IMovieService _movieService;
        public MoviesController(IMovieService movieService)
        {
            _movieService = movieService;
        }
        // GET api/movies: tüm filmleri pageIndex/pageSize parametrelerine göre sayfalı döner
        [HttpGet("api/movies")]
        public ActionResult<PagedResponse<MovieSummaryDto>> GetMovies(
            [FromQuery] int pageIndex = 1,
            [FromQuery] int pageSize = 10)
        {
            var result = _movieService.GetPagedSummaries(pageIndex, pageSize);
            return Ok(result);
        }
        // GET api/movies/search: search parametresine göre başlık/özet/tür içinde arama yapıp sayfalı sonuç döner
        [HttpGet("api/movies/search")]
        public ActionResult<PagedResponse<MovieSummaryDto>> SearchMovies(
            [FromQuery] int pageIndex = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] string? search = null)
        {
            var result = _movieService.SearchMovies(pageIndex, pageSize, search);
            return Ok(result);
        }
        // GET api/movies/genreId: verilen tür (genre) id'sine sahip filmleri sayfalı döner
        [HttpGet("api/movies/genreId")]
        public ActionResult<PagedResponse<MovieSummaryDto>> GetMoviesByGenre(
            [FromQuery] int pageIndex = 1,
            [FromQuery] int pageSize = 10,
            [FromQuery] int genreId = 0)
        {
            var result = _movieService.GetByGenre(pageIndex, pageSize, genreId);
            return Ok(result);
        }
        // GET api/movies/{id}: tek bir filmin detayını id ile getirir, yoksa 404 döner
        [HttpGet("api/movies/{id:int}")]
        public ActionResult<MovieDetailsDto> GetMovieById(
            int id,
            [FromQuery] int pageIndex = 1,
            [FromQuery] int pageSize = 10)
        {
            var movie = _movieService.GetDetailsById(id);
            if (movie == null)
            {
                return NotFound();
            }
            return Ok(movie);
        }
    }
}