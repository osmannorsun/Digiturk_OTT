namespace Project_osman.Repositories.Auth
{
    // Auth repository sözleşmesi: kullanıcı adı/şifre doğrulamasını soyutlar
    public interface IAuthRepository
    {
        bool ValidateCredentials(string username, string password);
    }
}