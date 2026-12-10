package in.whiskerwag.servlet;

import in.whiskerwag.service.*;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.Map;

@WebServlet("/api/adoptions")
public class AdoptionServlet extends ApiServlet {
    private final AdoptionService service=new AdoptionService();
    @Override protected void doPost(HttpServletRequest req,HttpServletResponse resp) throws IOException {
        HttpSession session=req.getSession(false);
        if(session==null || session.getAttribute("userId")==null){error(resp,401,"Please create an account or sign in before applying.");return;}
        try {
            Map<?,?> b=body(req);
            int userId=(Integer)session.getAttribute("userId");
            int requestId=service.submit(userId,integer(b,"petId"),str(b,"housingType"),
                str(b,"address"),str(b,"otherPets"),str(b,"experience"));
            json(resp,201,Map.of("message","Your adoption application has been submitted.","requestId",requestId));
        } catch(ValidationException e){error(resp,400,e.getMessage());}
          catch(Exception e){getServletContext().log("Adoption request failed",e);error(resp,500,"Unable to submit the application.");}
    }
}
