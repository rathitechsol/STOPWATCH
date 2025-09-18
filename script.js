class Stopwatch {
    constructor() {
        this.hours = 0;
        this.minutes = 0;
        this.seconds = 0;
        this.milliseconds = 0;
        this.isRunning = false;
        this.interval = null;
        this.flags = [];

        // DOM elements
        this.hoursElement = document.getElementById('hours');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        this.millisecondsElement = document.getElementById('milliseconds');
        this.startStopButton = document.getElementById('startStop');
        this.resetButton = document.getElementById('reset');
        this.flagButton = document.getElementById('flag');
        this.flagsContainer = document.getElementById('flags');

        // Bind event listeners
        this.startStopButton.addEventListener('click', () => this.toggleStartStop());
        this.resetButton.addEventListener('click', () => this.reset());
        this.flagButton.addEventListener('click', () => this.addFlag());

        // Initialize display
        this.updateDisplay();
    }

    toggleStartStop() {
        if (this.isRunning) {
            this.stop();
            this.startStopButton.innerHTML = '<i class="fas fa-play"></i><span>START</span>';
            this.startStopButton.classList.remove('running');
        } else {
            this.start();
            this.startStopButton.innerHTML = '<i class="fas fa-pause"></i><span>STOP</span>';
            this.startStopButton.classList.add('running');
        }
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            const startTime = Date.now() - (this.hours * 3600000 + this.minutes * 60000 + this.seconds * 1000 + this.milliseconds);
            
            this.interval = setInterval(() => {
                const currentTime = Date.now() - startTime;
                this.hours = Math.floor(currentTime / 3600000);
                this.minutes = Math.floor((currentTime % 3600000) / 60000);
                this.seconds = Math.floor((currentTime % 60000) / 1000);
                this.milliseconds = Math.floor((currentTime % 1000) / 10);
                this.updateDisplay();
            }, 10);
        }
    }

    stop() {
        if (this.isRunning) {
            this.isRunning = false;
            clearInterval(this.interval);
        }
    }

    reset() {
        this.stop();
        this.hours = 0;
        this.minutes = 0;
        this.seconds = 0;
        this.milliseconds = 0;
        this.flags = [];
        this.flagsContainer.innerHTML = '';
        this.updateDisplay();
        this.startStopButton.innerHTML = '<i class="fas fa-play"></i><span>START</span>';
        this.startStopButton.classList.remove('running');
    }

    addFlag() {
        if (this.isRunning) {
            const flagTime = this.formatTime();
            this.flags.push(flagTime);
            
            const flagElement = document.createElement('div');
            flagElement.className = 'flag-item';
            flagElement.textContent = `Flag ${this.flags.length}: ${flagTime}`;
            
            this.flagsContainer.insertBefore(flagElement, this.flagsContainer.firstChild);
        }
    }

    formatTime() {
        return `${this.padNumber(this.hours)}:${this.padNumber(this.minutes)}:${this.padNumber(this.seconds)}:${this.padNumber(this.milliseconds)}`;
    }

    padNumber(number) {
        return number.toString().padStart(2, '0');
    }

    updateDisplay() {
        this.hoursElement.textContent = this.padNumber(this.hours);
        this.minutesElement.textContent = this.padNumber(this.minutes);
        this.secondsElement.textContent = this.padNumber(this.seconds);
        this.millisecondsElement.textContent = this.padNumber(this.milliseconds);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Stopwatch();
}); 