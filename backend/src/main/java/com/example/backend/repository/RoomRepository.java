package com.example.backend.repository;

import com.example.backend.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    
    Optional<Room> findByRoomNumber(String roomNumber);
    
    List<Room> findByStatus(Room.RoomStatus status);
    
    List<Room> findByRoomType(String roomType);
    
    @Query("SELECT r FROM Room r WHERE r.status = 'AVAILABLE'")
    List<Room> findAvailableRooms();
    
    boolean existsByRoomNumber(String roomNumber);
}