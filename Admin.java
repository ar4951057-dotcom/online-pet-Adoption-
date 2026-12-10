package in.whiskerwag.model;

public final class Admin extends User {
    public Admin(int id, String name, String email, String phone) {
        super(id, name, email, phone);
    }
    @Override public String getRole() { return "ADMIN"; }
}
