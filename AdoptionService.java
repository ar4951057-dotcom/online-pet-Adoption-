package in.whiskerwag.service;

import in.whiskerwag.dao.AdoptionDao;
import java.sql.SQLException;
import java.util.List;

/** Service layer keeps validation and workflow rules out of Servlets. */
public class AdoptionService {
    private final AdoptionDao dao = new AdoptionDao();

    public int submit(int userId, int petId, String housing, String address,
                      String otherPets, String experience) throws ValidationException, SQLException {
        if(userId <= 0 || petId <= 0) throw new ValidationException("Please sign in and choose a pet.");
        if(housing == null || housing.isBlank()) throw new ValidationException("Housing type is required.");
        if(address == null || address.isBlank()) throw new ValidationException("Address is required.");
        if(address.length() > 500) throw new ValidationException("Address is too long.");
        return dao.create(userId,petId,housing.trim(),address.trim(),safe(otherPets),safe(experience));
    }
    private String safe(String s) { return s == null ? "" : s.trim(); }
}
