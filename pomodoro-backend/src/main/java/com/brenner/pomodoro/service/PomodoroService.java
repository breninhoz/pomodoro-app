package com.brenner.pomodoro.service;

import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

@Service
public class PomodoroService {

    private int tempo = 25 * 60;
    private boolean rodando = false;
    private int tempoFoco = 25 * 60;
    private int tempoPausa = 5 * 60;

    private boolean foco = true; // true = foco | false = pausa

    public int getTempo() {
        return tempo;
    }

    public boolean isFoco() {
        return foco;
    }

    public void iniciar() {
        rodando = true;
    }

    public void pausar() {
        rodando = false;
    }

    public void resetar() {
        foco = true;
        tempo = tempoFoco;
        rodando = false;
    }

    public void configurar(int focoMin, int pausaMin) {
        this.tempoFoco = focoMin * 60;
        this.tempoPausa = pausaMin * 60;

        if (foco) {
            tempo = tempoFoco;
        } else {
            tempo = tempoPausa;
        }
    }

    private void trocarModo() {
        foco = !foco;

        if (foco) {
            tempo = tempoFoco;
        } else {
            tempo = tempoPausa;
        }
    }

    @PostConstruct
    public void iniciarTimer() {
        new Thread(() -> {
            while (true) {
                try {
                    Thread.sleep(1000);

                    if (rodando && tempo > 0) {
                        tempo--;
                    }

                    if (tempo == 0) {
                        trocarModo();
                    }

                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        }).start();
    }
}