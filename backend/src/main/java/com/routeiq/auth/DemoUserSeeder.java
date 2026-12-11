package com.routeiq.auth;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Creates one user per role the first time the app starts on an empty database,
 * so you can log in straight away. Turn it off in production with SEED_DEMO_USERS=false.
 */
@Component
@ConditionalOnProperty(name = "routeiq.seed-demo-users", havingValue = "true")
public class DemoUserSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DemoUserSeeder.class);

    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final String demoPassword;

    public DemoUserSeeder(UserRepository users, PasswordEncoder encoder,
                          @Value("${routeiq.seed-password:Password@123}") String demoPassword) {
        this.users = users;
        this.encoder = encoder;
        this.demoPassword = demoPassword;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (users.count() > 0) {
            return;
        }
        String hash = encoder.encode(demoPassword);
        users.save(new AppUser("Admin Demo", "admin@routeiq.com", hash, Role.ADMIN));
        users.save(new AppUser("Dispatcher Demo", "dispatcher@routeiq.com", hash, Role.DISPATCHER));
        users.save(new AppUser("Driver Demo", "driver@routeiq.com", hash, Role.DRIVER));
        log.warn("Created demo users admin@, dispatcher@ and driver@routeiq.com. "
                + "Set SEED_DEMO_USERS=false before any public deployment.");
    }
}
