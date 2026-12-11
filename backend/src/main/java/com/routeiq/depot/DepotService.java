package com.routeiq.depot;

import com.routeiq.common.NotFoundException;
import com.routeiq.depot.dto.DepotRequest;
import com.routeiq.depot.dto.DepotResponse;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DepotService {

    private final DepotRepository repository;

    public DepotService(DepotRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<DepotResponse> list() {
        return repository.findAll().stream().map(DepotResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public DepotResponse get(Long id) {
        return DepotResponse.from(find(id));
    }

    @Transactional
    public DepotResponse create(DepotRequest req) {
        Depot depot = new Depot(req.name().trim(), blankToNull(req.address()), req.latitude(), req.longitude());
        return DepotResponse.from(repository.save(depot));
    }

    @Transactional
    public DepotResponse update(Long id, DepotRequest req) {
        Depot depot = find(id);
        depot.setName(req.name().trim());
        depot.setAddress(blankToNull(req.address()));
        depot.setLatitude(req.latitude());
        depot.setLongitude(req.longitude());
        return DepotResponse.from(depot);
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(find(id));
        // flush now so "depot is still used by a vehicle" is reported as a clear 409 error
        repository.flush();
    }

    private Depot find(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new NotFoundException("Depot " + id + " not found"));
    }

    private static String blankToNull(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }
}
