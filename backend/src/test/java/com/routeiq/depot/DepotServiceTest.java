package com.routeiq.depot;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import com.routeiq.common.NotFoundException;
import com.routeiq.depot.dto.DepotRequest;
import com.routeiq.depot.dto.DepotResponse;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class DepotServiceTest {

    private DepotRepository repository;
    private DepotService service;

    @BeforeEach
    void setUp() {
        repository = mock(DepotRepository.class);
        service = new DepotService(repository);
        when(repository.save(any(Depot.class))).thenAnswer(inv -> inv.getArgument(0));
    }

    @Test
    void createTrimsNameAndTurnsBlankAddressIntoNull() {
        DepotResponse created = service.create(new DepotRequest("  Central  ", "   ", 17.39, 78.46));

        assertEquals("Central", created.name());
        assertNull(created.address());
        assertEquals(17.39, created.latitude());
    }

    @Test
    void updateChangesAllFields() {
        Depot existing = new Depot("Old", "Old address", 1, 2);
        when(repository.findById(5L)).thenReturn(Optional.of(existing));

        DepotResponse updated = service.update(5L, new DepotRequest("New", "New address", 17.4, 78.5));

        assertEquals("New", updated.name());
        assertEquals("New address", updated.address());
        assertEquals(78.5, updated.longitude());
    }

    @Test
    void unknownDepotIsNotFound() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(NotFoundException.class, () -> service.get(99L));
        assertThrows(NotFoundException.class, () -> service.delete(99L));
    }

    @Test
    void requestValidationRejectsBadInput() {
        Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

        assertTrue(validator.validate(new DepotRequest("Ok", null, 17.0, 78.0)).isEmpty());
        assertFalse(validator.validate(new DepotRequest("", null, 17.0, 78.0)).isEmpty());
        assertFalse(validator.validate(new DepotRequest("Ok", null, 95.0, 78.0)).isEmpty());
        assertFalse(validator.validate(new DepotRequest("Ok", null, 17.0, 200.0)).isEmpty());
    }
}
