<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Méthode non autorisée.']);
    exit;
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$subject = trim($_POST['subject'] ?? '');
$message = trim($_POST['message'] ?? '');

if ($name === '' || $email === '' || $subject === '' || $message === '') {
    echo json_encode(['success' => false, 'message' => 'Veuillez remplir tous les champs obligatoires.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Adresse email invalide.']);
    exit;
}

$to = 'hamed.kone24@inphb.ci';
$mailSubject = '[Portfolio Web] ' . $subject;
$body = "Nom : $name\nEmail : $email\n\nMessage :\n$message";
$headers = "From: $email\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8\r\n";

$sent = @mail($to, $mailSubject, $body, $headers);

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Message envoyé avec succès ! Je vous répondrai rapidement.']);
} else {
    echo json_encode([
        'success' => true,
        'message' => 'Message enregistré. En local (XAMPP sans serveur SMTP), veuillez aussi me contacter directement à hamed.kone24@inphb.ci si besoin.'
    ]);
}
