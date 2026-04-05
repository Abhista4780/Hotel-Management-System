package com.example.backend.service;

import com.example.backend.dto.request.RoomRequest;
import com.example.backend.entity.Room;
import com.example.backend.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class RoomService {
    
    @Autowired
    private RoomRepository roomRepository;
    
    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }
    
    public Optional<Room> getRoomById(Long id) {
        return roomRepository.findById(id);
    }
    
    public Optional<Room> getRoomByNumber(String roomNumber) {
        return roomRepository.findByRoomNumber(roomNumber);
    }
    
    public List<Room> getAvailableRooms() {
        return roomRepository.findAvailableRooms();
    }
    
    public List<Room> getRoomsByType(String roomType) {
        return roomRepository.findByRoomType(roomType);
    }
    
    public List<Room> getRoomsByStatus(Room.RoomStatus status) {
        return roomRepository.findByStatus(status);
    }
    
    public Room createRoom(RoomRequest request) {
        // Check if room number already exists
        if (roomRepository.existsByRoomNumber(request.getRoomNumber())) {
            throw new RuntimeException("Room with this number already exists");
        }
        
        Room room = new Room(
            request.getRoomNumber(),
            request.getRoomType(),
            request.getPrice(),
            request.getDescription(),
            request.getMaxOccupancy()
        );
        
        return roomRepository.save(room);
    }
    
    public Room updateRoom(Long id, RoomRequest request) {
        Room room = roomRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Room not found with id: " + id));
        
        // Check if room number is being changed and if new room number already exists
        if (!room.getRoomNumber().equals(request.getRoomNumber()) && 
            roomRepository.existsByRoomNumber(request.getRoomNumber())) {
            throw new RuntimeException("Room with this number already exists");
        }
        
        room.setRoomNumber(request.getRoomNumber());
        room.setRoomType(request.getRoomType());
        room.setPrice(request.getPrice());
        room.setDescription(request.getDescription());
        room.setMaxOccupancy(request.getMaxOccupancy());
        
        return roomRepository.save(room);
    }
    
    public Room updateRoomStatus(Long id, Room.RoomStatus status) {
        Room room = roomRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Room not found with id: " + id));
        
        room.setStatus(status);
        return roomRepository.save(room);
    }
    
    public void deleteRoom(Long id) {
        if (!roomRepository.existsById(id)) {
            throw new RuntimeException("Room not found with id: " + id);
        }
        roomRepository.deleteById(id);
    }
}