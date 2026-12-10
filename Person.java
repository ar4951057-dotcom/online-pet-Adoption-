package in.whiskerwag.model;

/** Base class demonstrates inheritance and common person data. */
public abstract class Person {
    private final int id;
    private final String name;
    private final String email;

    protected Person(int id, String name, String email) {
        this.id = id; this.name = name; this.email = email;
    }
    public int getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public abstract String getRole();
}
