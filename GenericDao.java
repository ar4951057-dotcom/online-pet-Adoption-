package in.whiskerwag.dao;

import java.sql.SQLException;
import java.util.List;

/** Generic DAO contract uses Java generics for reusable data-access design. */
public interface GenericDao<T, ID> {
    T findById(ID id) throws SQLException;
    List<T> findAll() throws SQLException;
}
