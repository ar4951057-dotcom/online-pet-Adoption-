package in.whiskerwag.service;

import org.mindrot.jbcrypt.BCrypt;

/** Passwords are salted and hashed; plain-text passwords are never stored. */
public final class PasswordService {
    private PasswordService() {}
    public static String hash(String password) { return BCrypt.hashpw(password, BCrypt.gensalt(12)); }
    public static boolean matches(String password, String hash) { return BCrypt.checkpw(password, hash); }
}
