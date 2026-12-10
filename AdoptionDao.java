package in.whiskerwag.dao;

import in.whiskerwag.util.Database;
import java.sql.*;

public class AdoptionDao {
    public int create(int userId,int petId,String housing,String address,String otherPets,String experience) throws SQLException {
        String sql="INSERT INTO adoption_requests(user_id,pet_id,housing_type,address,other_pets,experience,status) VALUES(?,?,?,?,?,?,'PENDING')";
        try(Connection c=Database.getConnection(); PreparedStatement ps=c.prepareStatement(sql,Statement.RETURN_GENERATED_KEYS)){
            ps.setInt(1,userId); ps.setInt(2,petId); ps.setString(3,housing); ps.setString(4,address);
            ps.setString(5,otherPets); ps.setString(6,experience); ps.executeUpdate();
            try(ResultSet keys=ps.getGeneratedKeys()){if(keys.next()) return keys.getInt(1);}
        }
        throw new SQLException("Could not save adoption request.");
    }
}
