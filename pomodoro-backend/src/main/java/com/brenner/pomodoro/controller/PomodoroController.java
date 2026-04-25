package com.brenner.pomodoro.controller;

import com.brenner.pomodoro.service.PomodoroService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/pomodoro")
@CrossOrigin
public class PomodoroController {

    private final PomodoroService service;

    public PomodoroController(PomodoroService service) {
        this.service = service;
    }

    @GetMapping("/tempo")
    public int tempo() {
        return service.getTempo();
    }

    @PostMapping("/iniciar")
    public void iniciar() {
        service.iniciar();
    }

    @PostMapping("/pausar")
    public void pausar() {
        service.pausar();
    }

    @PostMapping("/resetar")
    public void resetar() {
        service.resetar();
    }

    @GetMapping("/status")
    public String status() {
        return service.isFoco() ? "FOCO" : "PAUSA";
    }

    @PostMapping("/configurar")
    public void configurar(@RequestParam int foco, @RequestParam int pausa) {
        service.configurar(foco, pausa);
    }
}
