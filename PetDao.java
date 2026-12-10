package in.whiskerwag.dao;

import in.whiskerwag.model.Pet;
import in.whiskerwag.util.Database;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class PetDao implements GenericDao<Pet, Integer> {
    @Override public Pet findById(Integer id) throws SQLException {
        String sql = "SELECT * FROM pets WHERE pet_id=?";
        try (Connection c=Database.getConnection(); PreparedStatement ps=c.prepareStatement(sql)) {
            ps.setInt(1,id);
            try(ResultSet rs=ps.executeQuery()){ return rs.next()?map(rs):null; }
        }
    }
    @Override public List<Pet> findAll() throws SQLException {
        List<Pet> pets=new ArrayList<>();
        String sql="SELECT * FROM pets WHERE status='AVAILABLE' ORDER BY pet_id";
        try(Connection c=Database.getConnection(); PreparedStatement ps=c.prepareStatement(sql);
            ResultSet rs=ps.executeQuery()){ while(rs.next()) pets.add(map(rs)); }
        return pets;
    }
    private Pet map(ResultSet r) throws SQLException {
        return new Pet(r.getInt("pet_id"),r.getString("name"),r.getString("species"),
            r.getString("breed"),r.getDouble("age_years"),r.getString("gender"),r.getString("size"),
            r.getString("location"),r.getString("description"),r.getString("status"),
            r.getBoolean("vaccinated"),r.getBoolean("neutered"));
    }
}
