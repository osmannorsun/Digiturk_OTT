using System.Text.Json.Serialization;

namespace Project_osman.DTOs;

public class MovieDetailsDto
{
    public bool Adult { get; set; }

    [JsonPropertyName("backdrop_path")]
    public string? BackdropPath { get; set; }

    [JsonPropertyName("belongs_to_collection")]
    public CollectionDto? BelongsToCollection { get; set; }

    public int Budget { get; set; }

    public List<GenreDto> Genres { get; set; } = new();

    public string Homepage { get; set; } = string.Empty;

    public int Id { get; set; }

    [JsonPropertyName("imdb_id")]
    public string? ImdbId { get; set; }

    [JsonPropertyName("origin_country")]
    public List<string> OriginCountry { get; set; } = new();

    [JsonPropertyName("original_language")]
    public string OriginalLanguage { get; set; } = string.Empty;

    [JsonPropertyName("original_title")]
    public string OriginalTitle { get; set; } = string.Empty;

    public string Overview { get; set; } = string.Empty;

    public double Popularity { get; set; }

    [JsonPropertyName("poster_path")]
    public string? PosterPath { get; set; }

    [JsonPropertyName("production_companies")]
    public List<ProductionCompanyDto> ProductionCompanies { get; set; } = new();

    [JsonPropertyName("production_countries")]
    public List<ProductionCountryDto> ProductionCountries { get; set; } = new();

    [JsonPropertyName("release_date")]
    public string ReleaseDate { get; set; } = string.Empty;

    public long Revenue { get; set; }

    public int Runtime { get; set; }

    public bool Softcore { get; set; }

    [JsonPropertyName("spoken_languages")]
    public List<SpokenLanguageDto> SpokenLanguages { get; set; } = new();

    public string Status { get; set; } = string.Empty;

    public string Tagline { get; set; } = string.Empty;

    public string Title { get; set; } = string.Empty;

    public bool Video { get; set; }

    [JsonPropertyName("vote_average")]
    public double VoteAverage { get; set; }

    [JsonPropertyName("vote_count")]
    public int VoteCount { get; set; }
}