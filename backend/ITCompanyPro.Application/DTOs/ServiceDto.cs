using System.ComponentModel.DataAnnotations;

namespace ITCompanyPro.Application.DTOs;

public class ServiceDto
{
    public int Id { get; set; }

    [Required, MaxLength(150)]
    public string Title { get; set; } = string.Empty;

    [Required]
    public string Description { get; set; } = string.Empty;

    public string IconName { get; set; } = string.Empty;
    public int DisplayOrder { get; set; }
}
