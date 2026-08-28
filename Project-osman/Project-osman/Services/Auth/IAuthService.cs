using Project_osman.DTOs.Auth;

namespace Project_osman.Services.Auth
{
    public interface IAuthService
    {
        LoginResponseDto? Authenticate(LoginRequestDto request);
    }
}