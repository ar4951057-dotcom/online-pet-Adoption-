package in.whiskerwag.model;

public class User extends Person {
    private final String phone;
    public User(int id, String name, String email, String phone) {
        super(id, name, email); this.phone = phone;
    }
    public String getPhone() { return phone; }
    @Override public String getRole() { return "USER"; }
}
