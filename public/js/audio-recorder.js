// public/js/audio-recorder.js

document.addEventListener('DOMContentLoaded', () => {
    const recordBtn = document.getElementById('record-btn');
    const stopBtn = document.getElementById('stop-btn');
    const audioPlayback = document.getElementById('audio-playback');
    const submitForm = document.getElementById('audio-form');
    const submitBtn = submitForm.querySelector('button[type="submit"]');

    let mediaRecorder;
    let audioChunks = [];
    let audioBlob;

    if (!recordBtn) return; // Exit if not on the audio submission page

    recordBtn.addEventListener('click', async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder = new MediaRecorder(stream);

            mediaRecorder.ondataavailable = e => {
                audioChunks.push(e.data);
            };

            mediaRecorder.onstop = () => {
                audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                const audioUrl = URL.createObjectURL(audioBlob);
                audioPlayback.src = audioUrl;
                audioPlayback.style.display = 'block';
                submitBtn.disabled = false;
                audioChunks = [];
            };

            mediaRecorder.start();
            recordBtn.disabled = true;
            stopBtn.disabled = false;
        } catch (err) {
            console.error('Error accessing microphone:', err);
            alert('মাইক্রোফোন অ্যাক্সেস করতে সমস্যা হয়েছে।');
        }
    });

    stopBtn.addEventListener('click', () => {
        if (mediaRecorder && mediaRecorder.state === 'recording') {
            mediaRecorder.stop();
            recordBtn.disabled = false;
            stopBtn.disabled = true;
        }
    });

    submitForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!audioBlob) {
            alert('দয়া করে প্রথমে একটি অডিও রেকর্ড করুন।');
            return;
        }

        const formData = new FormData();
        formData.append('audio', audioBlob, 'conversation.webm');
        formData.append('speaker_role', document.getElementById('speaker_role').value);
        formData.append('context_desc', document.getElementById('context_desc').value);

        fetch('/api/data/audio', {
            method: 'POST',
            body: formData,
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('আপনার অডিও ডেটা সফলভাবে জমা দেওয়া হয়েছে!');
                window.location.href = '/dashboard';
            } else {
                alert('ডেটা জমা দিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('একটি অপ্রত্যাশিত ত্রুটি হয়েছে।');
        });
    });
});
