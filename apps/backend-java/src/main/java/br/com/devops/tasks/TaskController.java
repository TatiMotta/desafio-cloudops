package br.com.devops.tasks;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
public class TaskController {

    private final List<Task> tasks = new CopyOnWriteArrayList<>();
    private final AtomicLong nextId = new AtomicLong(1);

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP", "service", "backend-java");
    }

    @GetMapping("/api/tasks")
    public List<Task> list() {
        return new ArrayList<>(tasks);
    }

    @PostMapping("/api/tasks")
    public ResponseEntity<?> create(@RequestBody Map<String, String> body) {
        String title = body.getOrDefault("title", "").trim();
        if (title.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "title is required"));
        }
        Task task = new Task(nextId.getAndIncrement(), title);
        tasks.add(task);
        return ResponseEntity.status(HttpStatus.CREATED).body(task);
    }

    @PatchMapping("/api/tasks/{id}")
    public ResponseEntity<?> toggle(@PathVariable long id) {
        return tasks.stream().filter(t -> t.getId() == id).findFirst()
                .<ResponseEntity<?>>map(t -> { t.toggle(); return ResponseEntity.ok(t); })
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "not found")));
    }

    @DeleteMapping("/api/tasks/{id}")
    public ResponseEntity<?> delete(@PathVariable long id) {
        boolean removed = tasks.removeIf(t -> t.getId() == id);
        return removed ? ResponseEntity.noContent().build()
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "not found"));
    }
}
