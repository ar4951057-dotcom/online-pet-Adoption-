package in.whiskerwag.model;

import java.time.LocalDateTime;

public class AdoptionRequest {
    private final int id, userId, petId;
    private final String housingType, address, otherPets, experience, status;
    private final LocalDateTime createdAt;

    public AdoptionRequest(int id, int userId, int petId, String housingType, String address,
                           String otherPets, String experience, String status, LocalDateTime createdAt) {
        this.id=id; this.userId=userId; this.petId=petId; this.housingType=housingType;
        this.address=address; this.otherPets=otherPets; this.experience=experience;
        this.status=status; this.createdAt=createdAt;
    }
    public int getId(){return id;} public int getUserId(){return userId;}
    public int getPetId(){return petId;} public String getHousingType(){return housingType;}
    public String getAddress(){return address;} public String getOtherPets(){return otherPets;}
    public String getExperience(){return experience;} public String getStatus(){return status;}
    public LocalDateTime getCreatedAt(){return createdAt;}
}
