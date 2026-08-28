using System.Text.Json.Serialization;

namespace Project_osman.DTOs;

public class SpokenLanguageDto
{
    [JsonPropertyName("english_name")]
    public string EnglishName { get; set; } = string.Empty;

    [JsonPropertyName("iso_639_1")]
    public string Iso6391 { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;
}