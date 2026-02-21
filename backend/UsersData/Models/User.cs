using System.ComponentModel.DataAnnotations;

namespace UsersData.Models
{
    public class User
    {
        [Key]
        public int id { get; set; }
        [Required]
        public string? username { get; set; }
        [Required]
        public string? email { get; set; }
        [Required]
        public string? password { get; set; }
    }
}
