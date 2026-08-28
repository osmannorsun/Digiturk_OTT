using System.Text.Json.Serialization;

namespace Project_osman.DTOs;

public class ProductionCountryDto
{
    [JsonPropertyName("iso_3166_1")]
    public string Iso31661 { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;
}