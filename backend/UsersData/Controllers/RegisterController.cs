using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using UsersData.Database;
using UsersData.Models;

namespace UsersData.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RegisterController : ControllerBase
    {
        private readonly UsersDbContext _context;

        public RegisterController(UsersDbContext dbContext )
        {
            _context = dbContext;
        }

        [HttpPost]

        public IActionResult Result([FromBody] Register register)
        {
            if(_context.users.Any(i=>i.email == register.Email))
            {
                return BadRequest("Email already registered");
            }

            var user = new User
            {
                username = register.Username,
                email = register.Email,
                password = register.Password
            };
            _context.users.Add(user);
            _context.SaveChanges();
            return Ok(user);
        }
    }
}
