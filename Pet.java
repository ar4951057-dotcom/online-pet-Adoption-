package in.whiskerwag.model;

public class Pet {
    private final int id;
    private final String name, species, breed, gender, size, location, description, status;
    private final double age;
    private final boolean vaccinated, neutered;

    public Pet(int id, String name, String species, String breed, double age, String gender,
               String size, String location, String description, String status,
               boolean vaccinated, boolean neutered) {
        this.id=id; this.name=name; this.species=species; this.breed=breed; this.age=age;
        this.gender=gender; this.size=size; this.location=location; this.description=description;
        this.status=status; this.vaccinated=vaccinated; this.neutered=neutered;
    }
    public int getId(){return id;} public String getName(){return name;}
    public String getSpecies(){return species;} public String getBreed(){return breed;}
    public double getAge(){return age;} public String getGender(){return gender;}
    public String getSize(){return size;} public String getLocation(){return location;}
    public String getDescription(){return description;} public String getStatus(){return status;}
    public boolean isVaccinated(){return vaccinated;} public boolean isNeutered(){return neutered;}
}
