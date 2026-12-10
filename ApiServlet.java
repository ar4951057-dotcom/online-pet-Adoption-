package in.whiskerwag.servlet;

import com.google.gson.Gson;
import jakarta.servlet.http.*;
import jakarta.servlet.ServletException;
import java.io.IOException;
import java.util.Map;

public abstract class ApiServlet extends HttpServlet {
    protected final Gson gson = new Gson();
    protected void json(HttpServletResponse resp,int status,Object data) throws IOException {
        resp.setStatus(status); resp.setContentType("application/json"); resp.setCharacterEncoding("UTF-8");
        resp.getWriter().write(gson.toJson(data));
    }
    protected Map<?,?> body(HttpServletRequest req) throws IOException {
        return gson.fromJson(req.getReader(),Map.class);
    }
    protected String str(Map<?,?> m,String key) { Object v=m.get(key); return v==null?null:String.valueOf(v).trim(); }
    protected int integer(Map<?,?> m,String key) {
        Object v=m.get(key); if(v==null) return 0;
        try{return (int)Double.parseDouble(v.toString());}catch(NumberFormatException e){return 0;}
    }
    protected void error(HttpServletResponse resp,int status,String message) throws IOException {
        json(resp,status,Map.of("error",message));
    }
}
