using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Project_osman.DTOs.Auth;
using Project_osman.Repositories.Auth;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace Project_osman.Services.Auth
{
    public class AuthService : IAuthService
    {
        private readonly IAuthRepository _authRepository;
        private readonly IConfiguration _config;

        public AuthService(IAuthRepository authRepository, IConfiguration config)
        {
            _authRepository = authRepository;
            _config = config;
        }

        public LoginResponseDto? Authenticate(LoginRequestDto request)
        {
            var isValid = _authRepository.ValidateCredentials(request.Username, request.Password);
            if (!isValid)
                return null;

            var expireMinutes = int.Parse(_config["Jwt:ExpireMinutes"]!);
            var expires = DateTime.UtcNow.AddMinutes(expireMinutes);

            var claims = new[]
            {
                new Claim(ClaimTypes.Name, request.Username)
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: expires,
                signingCredentials: creds
            );

            var tokenString = new JwtSecurityTokenHandler().WriteToken(token);

            return new LoginResponseDto
            {
                Token = tokenString,
                ExpiresAt = expires
            };
        }
    }
}