package in.whiskerwag.dao;

import in.whiskerwag.model.*;
import in.whiskerwag.util.Database;
import java.sql.*;

public class UserDao {
    public int create(String name,String email,String phone,String passwordHash) throws SQLException {
        String sql="INSERT INTO users(name,email,phone,password_hash,role) VALUES(?,?,?,?, 'USER')";
        try(Connection c=Database.getConnection(); PreparedStatement ps=c.prepareStatement(sql,Statement.RETURN_GENERATED_KEYS)){
            ps.setString(1,name); ps.setString(2,email); ps.setString(3,phone); ps.setString(4,passwordHash);
            ps.executeUpdate(); try(ResultSet keys=ps.getGeneratedKeys()){ if(keys.next()) return keys.getInt(1); }
        }
        throw new SQLException("Could not create user.");
    }
    public User authenticate(String email) throws SQLException {
        String sql="SELECT user_id,name,email,phone,password_hash,role FROM users WHERE email=?";
        try(Connection c=Database.getConnection(); PreparedStatement ps=c.prepareStatement(sql)){
            ps.setString(1,email);
            try(ResultSet rs=ps.executeQuery()){
                if(!rs.next()) return null;
                String role=rs.getString("role");
                if("ADMIN".equals(role)) return new Admin(rs.getInt("user_id"),rs.getString("name"),rs.getString("email"),rs.getString("phone"));
                return new User(rs.getInt("user_id"),rs.getString("name"),rs.getString("email"),rs.getString("phone"));
            }
        }
    }
    public String passwordHash(String email) throws SQLException {
        try(Connection c=Database.getConnection(); PreparedStatement ps=c.prepareStatement("SELECT password_hash FROM users WHERE email=?")){
            ps.setString(1,email); try(ResultSet rs=ps.executeQuery()){return rs.next()?rs.getString(1):null;}
        }
    }
    public boolean emailExists(String email) throws SQLException {
        try(Connection c=Database.getConnection(); PreparedStatement ps=c.prepareStatement("SELECT 1 FROM users WHERE email=?")){
            ps.setString(1,email); try(ResultSet rs=ps.executeQuery()){return rs.next();}
        }
    }
}
