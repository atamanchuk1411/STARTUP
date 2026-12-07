<?php
$name = $_POST["userName"];
$email = $_POST["userEmail"];
$subject = $_POST["subject"];
$company = $_POST["companyName"];
$message = $_POST["message"];

$token = "9200594799:AAGqy9TUoiYdCFE5KUPivnWi-qM_GwtXXtc";
$chat_id = 5340650124;

$safeName = htmlspecialchars($name, ENT_QUOTES, "UTF-8");
$safeEmail = htmlspecialchars($email, ENT_QUOTES, "UTF-8");
$safeSubject = htmlspecialchars($subject, ENT_QUOTES, "UTF-8");
$safeCompany = htmlspecialchars($company, ENT_QUOTES, "UTF-8");
$safeMessage = htmlspecialchars($message, ENT_QUOTES, "UTF-8");

$text = "<b>Заявка</b>\n\n\n"
    . "<u>Ім'я</u>: <b>$safeName</b>\n"
    . "<u>Email</u>: <b>$safeEmail</b>\n"
    . "<u>Тема</u>: <b>$safeSubject</b>\n"
    . "<u>Компанія</u>: <b>$safeCompany</b>\n\n\n";

if ($message != "") {
    $text .= "<u>Коментар</u>: <i>$safeMessage</i>\n";
}

$urlQuery = "https://api.telegram.org/bot$token/sendMessage?chat_id=$chat_id&text="
    . urlencode($text)
    . "&parse_mode=HTML";

$result = file_get_contents($urlQuery);
?>

<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <title>Повідомлення надіслано</title>
    <style>
        body {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
            gap: 16px;
        }
        .back-btn {
            display: inline-block;
            padding: 10px 20px;
            background: #222;
            color: #fff;
            text-decoration: none;
            border-radius: 6px;
            transition: .5s;
        }
        .back-btn:hover {
            background: #c0301c;
        }
    </style>
</head>
<body>
    <p>Повідомлення надіслано!</p>
    <a class="back-btn" href="http://192.168.0.180:3000/">Повернутися на сайт</a>
</body>
</html>