using Microsoft.Extensions.Configuration;
namespace Project_osman.Repositories.Auth
{
    public class AuthRepository : IAuthRepository
    {
        private readonly IConfiguration _config;
        public AuthRepository(IConfiguration config)
        {
            _config = config;
        }
        // appsettings/config'te tanımlı sabit kullanıcı adı ve şifreyle karşılaştırma yapar (DB yok, statik kullanıcı)
        public bool ValidateCredentials(string username, string password)
        {
            var validUsername = _config["StaticUser:Username"];
            var validPassword = _config["StaticUser:Password"];
            return username == validUsername && password == validPassword;
        }
    }
}