let port;
let writer;

const btnConnect = document.getElementById('btnConnect');
const slider1 = document.getElementById('slider1');
const slider2 = document.getElementById('slider2');
const angle1Text = document.getElementById('angle1');
const angle2Text = document.getElementById('angle2');
const led1 = document.getElementById('led1');
const led2 = document.getElementById('led2');

// Conexão via Web Serial API
btnConnect.addEventListener('click', async () => {
    if ('serial' in navigator) {
        try {
            port = await navigator.serial.requestPort();
            await port.open({ baudRate: 9600 });

            const textEncoder = new TextEncoderStream();
            textEncoder.readable.pipeTo(port.writable);
            writer = textEncoder.writable.getWriter();

            btnConnect.innerText = "Arduino Conectado";
            btnConnect.style.backgroundColor = "#6c757d";
            btnConnect.disabled = true;

            slider1.disabled = false;
            slider2.disabled = false;
        } catch (err) {
            alert("Erro ao conectar à porta serial: " + err);
        }
    } else {
        alert("Navegador não suporta a Web Serial API. Abra usando Google Chrome, Microsoft Edge ou Brave.");
    }
});

// Envia o comando serial para o Arduino
async function sendCommand(command) {
    if (writer) {
        await writer.write(command + "\n");
    }
}

// Controle do Servo 1
slider1.addEventListener('input', (e) => {
    const val = e.target.value;
    angle1Text.innerText = val;

    if (val > 0) {
        led1.classList.add('active');
    } else {
        led1.classList.remove('active');
    }

    sendCommand("S1:" + val);
});

// Controle do Servo 2
slider2.addEventListener('input', (e) => {
    const val = e.target.value;
    angle2Text.innerText = val;

    if (val > 0) {
        led2.classList.add('active');
    } else {
        led2.classList.remove('active');
    }

    sendCommand("S2:" + val);
});