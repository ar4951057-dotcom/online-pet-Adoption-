package in.whiskerwag.util;

import java.io.InputStream;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

/** Central JDBC connection factory. Credentials are read from WEB-INF/classes/db.properties. */
public final class Database {
    private static final Properties CONFIG = new Properties();

    static {
        try (InputStream in = Database.class.getClassLoader().getResourceAsStream("db.properties")) {
            if (in == null) throw new IllegalStateException(
                "Missing db.properties. Copy db.properties.example to db.properties and configure MySQL.");
            CONFIG.load(in);
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (Exception e) {
            throw new ExceptionInInitializerError(e);
        }
    }

    private Database() {}

    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(
            CONFIG.getProperty("db.url"),
            CONFIG.getProperty("db.username"),
            CONFIG.getProperty("db.password"));
    }
}
