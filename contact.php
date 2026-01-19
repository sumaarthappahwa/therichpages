
<?php
/**
 * The Rich Pages - Contact Form Handler
 */
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    $name    = strip_tags(trim($data['name'] ?? ''));
    $email   = filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL);
    $date    = strip_tags(trim($data['date'] ?? ''));
    $message = strip_tags(trim($data['message'] ?? ''));

    if (empty($name) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Please provide a valid name and email."]);
        exit;
    }

    $to      = "hello@therichpages.com";
    $subject = "Wedding Enquiry from $name";
    $body    = "Name: $name\nEmail: $email\nDate: $date\n\nMessage:\n$message";
    $headers = "From: webmaster@therichpages.com\r\nReply-To: $email";

    if (mail($to, $subject, $body, $headers)) {
        echo json_encode(["status" => "success", "message" => "Enquiry sent successfully! Our team will contact you soon."]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Server error. Please try again later."]);
    }
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method not allowed."]);
}
?>
