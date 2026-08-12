using System.ComponentModel.DataAnnotations;

namespace ITCompanyPro.Application.DTOs;

public class ProjectDto
{
    public int Id { get; set; }

    [Required, MaxLength(150)]
    public string Title { get; set; } = string.Empty;

    [Required]
    public string Description { get; set; } = string.Empty;

    public string ImageUrl { get; set; } = string.Empty;
    public string TechStack { get; set; } = string.Empty;
    public string ProjectUrl { get; set; } = string.Empty;
}
