using Microsoft.EntityFrameworkCore;
using UsersData.Models;

namespace UsersData.Database
{
    public class UsersDbContext:DbContext
    {
        public UsersDbContext(DbContextOptions<UsersDbContext> options): base(options)
        {

        }
        public DbSet<User> users { get; set; }
    }
}
