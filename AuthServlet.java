package in.whiskerwag.servlet;

import in.whiskerwag.dao.UserDao;
import in.whiskerwag.model.User;
import in.whiskerwag.service.PasswordService;
import in.whiskerwag.service.ValidationException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.Map;

@WebServlet("/api/auth/*")
public class AuthServlet extends ApiServlet {
    private final UserDao users = new UserDao();

    @Override protected void doPost(HttpServletRequest req,HttpServletResponse resp) throws IOException {
        String action=req.getPathInfo();
        try {
            Map<?,?> b=body(req);
            if("/register".equals(action)) {
                String name=str(b,"name"), email=str(b,"email"), phone=str(b,"phone"), password=str(b,"password");
                if(blank(name)||blank(email)||blank(password)||password.length()<8) {
                    error(resp,400,"Name, email and a password of at least 8 characters are required."); return;
                }
                if(users.emailExists(email)){error(resp,409,"An account with this email already exists.");return;}
                int id=users.create(name,email,phone,PasswordService.hash(password));
                req.getSession(true).setAttribute("userId",id);
                req.getSession().setAttribute("userName",name);
                json(resp,201,Map.of("message","Account created. You are signed in.","name",name)); return;
            }
            if("/login".equals(action)) {
                String email=str(b,"email"), password=str(b,"password");
                String hash=users.passwordHash(email==null?"":email);
                if(hash==null || password==null || !PasswordService.matches(password,hash)) {
                    error(resp,401,"Invalid email or password."); return;
                }
                User u=users.authenticate(email);
                req.getSession(true).setAttribute("userId",u.getId());
                req.getSession().setAttribute("userName",u.getName());
                req.getSession().setAttribute("role",u.getRole());
                json(resp,200,Map.of("message","Signed in successfully.","name",u.getName(),"role",u.getRole())); return;
            }
            error(resp,404,"Unknown authentication action.");
        } catch(Exception e){ getServletContext().log("Authentication failed",e); error(resp,500,"Authentication could not be completed."); }
    }
    @Override protected void doDelete(HttpServletRequest req,HttpServletResponse resp) throws IOException {
        HttpSession s=req.getSession(false); if(s!=null) s.invalidate();
        json(resp,200,Map.of("message","Signed out."));
    }
    private boolean blank(String s){return s==null||s.isBlank();}
}
