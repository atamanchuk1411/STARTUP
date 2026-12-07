<?php
$order = $_POST["order"];
$total = $_POST["total"];

$token = "9200594799:AAGqy9TUoiYdCFE5KUPivnWi-qM_GwtXXtc";
$chatId = 5340650124;

$safeOrder = htmlspecialchars($order, ENT_QUOTES, "UTF-8");
$safeTotal = htmlspecialchars($total, ENT_QUOTES, "UTF-8");

$text = "<b>Нове замовлення</b>\n\n";

if ($safeOrder != "") {
    $text .= $safeOrder . "\n\n";
}

$text .= "<u>Загальна сума</u>: <b>$safeTotal</b>\n";

$url = "https://api.telegram.org/bot$token/sendMessage?chat_id=$chatId&text="
    . urlencode($text)
    . "&parse_mode=HTML";

$result = file_get_contents($url);


if ($result !== false) {
    echo "ok";
} else {
    echo "error";
}
?>