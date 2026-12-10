package in.whiskerwag.servlet;

import in.whiskerwag.dao.PetDao;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.Map;

@WebServlet("/api/pets")
public class PetsServlet extends ApiServlet {
    private final PetDao dao = new PetDao();
    @Override protected void doGet(HttpServletRequest req,HttpServletResponse resp) throws IOException {
        try { json(resp,200,dao.findAll()); }
        catch(Exception e){ getServletContext().log("Pet listing failed",e); error(resp,500,"Unable to load pets."); }
    }
}
