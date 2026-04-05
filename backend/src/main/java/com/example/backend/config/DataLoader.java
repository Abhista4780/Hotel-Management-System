package com.example.backend.config;

import com.example.backend.entity.Room;
import com.example.backend.entity.Guest;
import com.example.backend.entity.Booking;
import com.example.backend.repository.RoomRepository;
import com.example.backend.repository.GuestRepository;
import com.example.backend.repository.BookingRepository;
import com.example.backend.entity.AppUser;
import com.example.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private RoomRepository roomRepository;
    
    @Autowired
    private GuestRepository guestRepository;
    
    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Seed admin user
        if (!userRepository.existsByEmail("admin@hotel.com")) {
            userRepository.save(new AppUser("admin@hotel.com", passwordEncoder.encode("admin123"), "Admin", "admin"));
            System.out.println("✅ Admin user seeded: admin@hotel.com / admin123");
        }
        // Only load data if no rooms exist
        if (roomRepository.count() == 0) {
            loadSampleRooms();
            loadSampleGuests();
            loadSampleBookings();
        }
    }

    private void loadSampleRooms() {
        // Standard Single Rooms (101-105)
        roomRepository.save(new Room("101", "Standard Single", 89.99, 
            "Cozy single room with city view, perfect for solo travelers. Features comfortable single bed, work desk, and modern amenities.", 1));
        roomRepository.save(new Room("102", "Standard Single", 89.99, 
            "Comfortable single room with garden view. Includes free Wi-Fi, flat-screen TV, and complimentary breakfast.", 1));
        roomRepository.save(new Room("103", "Standard Single", 89.99, 
            "Modern single room with minimalist design. Features premium bedding, air conditioning, and 24/7 room service.", 1));
        roomRepository.save(new Room("104", "Standard Single", 89.99, 
            "Bright single room with large windows. Includes work station, mini-fridge, and coffee maker.", 1));
        roomRepository.save(new Room("105", "Standard Single", 89.99, 
            "Elegant single room with contemporary furnishing. Features marble bathroom and city skyline view.", 1));

        // Deluxe Double Rooms (201-206)
        roomRepository.save(new Room("201", "Deluxe Double", 149.99, 
            "Spacious double room with king-size bed and panoramic city view. Features luxury amenities and marble bathroom.", 2));
        roomRepository.save(new Room("202", "Deluxe Double", 149.99, 
            "Premium double room with modern decor and balcony. Includes complimentary champagne and late checkout.", 2));
        roomRepository.save(new Room("203", "Deluxe Double", 149.99, 
            "Sophisticated double room with separate seating area. Features premium linens and pillow menu.", 2));
        roomRepository.save(new Room("204", "Deluxe Double", 149.99, 
            "Luxurious double room with floor-to-ceiling windows. Includes access to executive lounge.", 2));
        roomRepository.save(new Room("205", "Deluxe Double", 149.99, 
            "Elegant double room with garden terrace access. Features rainfall shower and premium toiletries.", 2));
        roomRepository.save(new Room("206", "Deluxe Double", 149.99, 
            "Contemporary double room with smart home technology. Includes voice-controlled amenities.", 2));

        // Family Suites (301-304)
        roomRepository.save(new Room("301", "Family Suite", 249.99, 
            "Spacious family suite with separate bedroom and living area. Perfect for families with children, includes kitchenette.", 4));
        roomRepository.save(new Room("302", "Family Suite", 249.99, 
            "Large family suite with two bedrooms and connecting bathroom. Features kids' entertainment center.", 4));
        roomRepository.save(new Room("303", "Family Suite", 249.99, 
            "Premium family suite with panoramic views and dining area. Includes complimentary cribs and high chairs.", 4));
        roomRepository.save(new Room("304", "Family Suite", 249.99, 
            "Modern family suite with bunk beds and play area. Features family-friendly amenities and games.", 4));

        // Presidential Suites (401-403)
        roomRepository.save(new Room("401", "Presidential Suite", 499.99, 
            "Luxurious presidential suite with private terrace and jacuzzi. Features butler service and premium dining.", 6));
        roomRepository.save(new Room("402", "Presidential Suite", 499.99, 
            "Opulent presidential suite with panoramic city views. Includes private chef service and limousine transfers.", 6));
        roomRepository.save(new Room("403", "Presidential Suite", 499.99, 
            "Grand presidential suite with multiple bedrooms and entertainment room. Features personal concierge service.", 6));

        // Business Rooms (501-502)
        roomRepository.save(new Room("501", "Business Double", 179.99, 
            "Executive business room with dedicated work space and meeting area. Features high-speed internet and printer access.", 2));
        roomRepository.save(new Room("502", "Business Double", 179.99, 
            "Professional business room with conference call setup. Includes complimentary business center access.", 2));

        System.out.println("✅ Successfully loaded 20 sample rooms into the database!");
    }
    
    private void loadSampleGuests() {
        // Create sample guests for demonstration
        guestRepository.save(new Guest("John", "Smith", "john.smith@email.com", "5550101234", "DL123456", "123 Main St, New York, NY 10001"));
        guestRepository.save(new Guest("Emma", "Johnson", "emma.johnson@email.com", "5550102345", "DL234567", "456 Oak Ave, Los Angeles, CA 90210"));
        guestRepository.save(new Guest("Michael", "Brown", "michael.brown@email.com", "5550103456", "DL345678", "789 Pine Rd, Chicago, IL 60601"));
        guestRepository.save(new Guest("Sarah", "Davis", "sarah.davis@email.com", "5550104567", "DL456789", "321 Elm St, Houston, TX 77001"));
        guestRepository.save(new Guest("David", "Wilson", "david.wilson@email.com", "5550105678", "DL567890", "654 Maple Dr, Phoenix, AZ 85001"));
        guestRepository.save(new Guest("Lisa", "Anderson", "lisa.anderson@email.com", "5550106789", "DL678901", "987 Cedar Ln, Philadelphia, PA 19101"));
        guestRepository.save(new Guest("James", "Taylor", "james.taylor@email.com", "5550107890", "DL789012", "147 Birch Way, San Antonio, TX 78201"));
        guestRepository.save(new Guest("Jennifer", "Martinez", "jennifer.martinez@email.com", "5550108901", "DL890123", "258 Spruce St, San Diego, CA 92101"));
        guestRepository.save(new Guest("Robert", "Garcia", "robert.garcia@email.com", "5550109012", "DL901234", "369 Willow Ave, Dallas, TX 75201"));
        guestRepository.save(new Guest("Maria", "Rodriguez", "maria.rodriguez@email.com", "5550110123", "DL012345", "741 Aspen Blvd, San Jose, CA 95101"));
        
        System.out.println("✅ Successfully loaded 10 sample guests into the database!");
    }
    
    private void loadSampleBookings() {
        List<Room> rooms = roomRepository.findAll();
        List<Guest> guests = guestRepository.findAll();
        
        // Create various booking scenarios for demonstration
        LocalDate today = LocalDate.now();
        
        // Past bookings (checked out)
        createBooking(guests.get(0), rooms.get(0), today.minusDays(10), today.minusDays(7), Booking.BookingStatus.CHECKED_OUT, 2, "Late checkout requested");
        createBooking(guests.get(1), rooms.get(5), today.minusDays(15), today.minusDays(12), Booking.BookingStatus.CHECKED_OUT, 2, "Anniversary celebration");
        createBooking(guests.get(2), rooms.get(10), today.minusDays(20), today.minusDays(17), Booking.BookingStatus.CHECKED_OUT, 4, "Family vacation");
        
        // Current bookings (checked in)
        createBooking(guests.get(3), rooms.get(1), today.minusDays(2), today.plusDays(3), Booking.BookingStatus.CHECKED_IN, 1, "Business trip");
        createBooking(guests.get(4), rooms.get(6), today.minusDays(1), today.plusDays(4), Booking.BookingStatus.CHECKED_IN, 2, "Honeymoon suite");
        createBooking(guests.get(5), rooms.get(16), today, today.plusDays(7), Booking.BookingStatus.CHECKED_IN, 6, "Corporate retreat");
        
        // Future bookings (confirmed)
        createBooking(guests.get(6), rooms.get(2), today.plusDays(5), today.plusDays(8), Booking.BookingStatus.CONFIRMED, 1, "Conference attendance");
        createBooking(guests.get(7), rooms.get(7), today.plusDays(10), today.plusDays(14), Booking.BookingStatus.CONFIRMED, 2, "Weekend getaway");
        createBooking(guests.get(8), rooms.get(11), today.plusDays(15), today.plusDays(20), Booking.BookingStatus.CONFIRMED, 4, "Spring break vacation");
        createBooking(guests.get(9), rooms.get(17), today.plusDays(25), today.plusDays(30), Booking.BookingStatus.CONFIRMED, 6, "Executive meeting");
        
        // Cancelled bookings
        createBooking(guests.get(0), rooms.get(3), today.plusDays(7), today.plusDays(10), Booking.BookingStatus.CANCELLED, 1, "Travel plans changed");
        createBooking(guests.get(1), rooms.get(8), today.plusDays(12), today.plusDays(15), Booking.BookingStatus.CANCELLED, 2, "Emergency cancellation");
        
        // Update room statuses based on current bookings
        updateRoomStatuses(rooms, today);
        
        System.out.println("✅ Successfully loaded 12 sample bookings into the database!");
    }
    
    private void createBooking(Guest guest, Room room, LocalDate checkIn, LocalDate checkOut, 
                              Booking.BookingStatus status, int numberOfGuests, String specialRequests) {
        Booking booking = new Booking(guest, room, checkIn, checkOut, numberOfGuests, specialRequests);
        booking.setStatus(status);
        booking.setBookingDate(LocalDateTime.now().minusDays(new Random().nextInt(30)));
        
        // Calculate total amount
        long nights = checkOut.toEpochDay() - checkIn.toEpochDay();
        double totalAmount = nights * room.getPrice();
        booking.setTotalAmount(totalAmount);
        
        bookingRepository.save(booking);
    }
    
    private void updateRoomStatuses(List<Room> rooms, LocalDate today) {
        // Set some rooms as occupied based on current bookings
        List<Booking> currentBookings = bookingRepository.findAll().stream()
            .filter(b -> b.getStatus() == Booking.BookingStatus.CHECKED_IN)
            .toList();
            
        for (Booking booking : currentBookings) {
            Room room = booking.getRoom();
            room.setStatus(Room.RoomStatus.OCCUPIED);
            roomRepository.save(room);
        }
        
        // Set a couple rooms under maintenance for variety
        if (rooms.size() > 18) {
            rooms.get(18).setStatus(Room.RoomStatus.MAINTENANCE);
            rooms.get(19).setStatus(Room.RoomStatus.MAINTENANCE);
            roomRepository.saveAll(List.of(rooms.get(18), rooms.get(19)));
        }
    }
}