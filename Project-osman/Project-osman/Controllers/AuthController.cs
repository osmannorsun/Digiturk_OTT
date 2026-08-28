using Project_osman.DTOs.Auth;
using Project_osman.Services.Auth;
using Microsoft.AspNetCore.Mvc;
namespace Project_osman.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }
        // POST api/auth/login: gelen kullanıcı adı/şifreyi AuthService'e doğrulatır,
        // geçersizse 401 döner, geçerliyse token vb. bilgileri içeren sonucu JSON olarak yollar
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequestDto request)
        {
            var result = _authService.Authenticate(request);
            if (result is null)
                return Unauthorized(new { message = "Kullanıcı adı veya şifre hatalı" });
            return Ok(result);
        }
    }
}