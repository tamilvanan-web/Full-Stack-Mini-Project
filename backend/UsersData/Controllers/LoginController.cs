using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using UsersData.Database;
using UsersData.Models;

namespace UsersData.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly UsersDbContext _context;
        public LoginController(UsersDbContext usersDb)
        {
            _context = usersDb;
        }

        [HttpPost]

        public IActionResult Login([FromBody] LoginDto login)
        {
            var data = _context.users.FirstOrDefault(i => i.email == login.Email && i.password == login.Password);
            if(data == null)
            {
                return Unauthorized("Invaild email or Password");
            }
            return Ok(data);
        }
    }
}
