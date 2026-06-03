<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
// // Database connection parameters
header("Content-Type:application/json");

$servername = "sql305.infinityfree.com";
$username = "if0_35977983";
$password = "R8IfzKEDKHC1h3t";
$dbname = "if0_35977983_weather_details";



$conn = new mysqli("$servername", "$username", "$password");

// Check connection
if ($conn->connect_error) {
     die("Connection failed: " . $conn->connect_error);
}

// Get past 7 days' data of a particular city
$city = isset($_GET['cityname']) ? $_GET['cityname'] : 'london';
$startDate = date('Y-m-d', strtotime('-7 days'));
$endDate = date('Y-m-d');

$sql = "SELECT * FROM weather_details WHERE city = '$city' AND date BETWEEN '$startDate' AND '$endDate' And date != CURDATE()"; 
$result = $conn->query($sql);

$data = array();
if ($result !== false && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
         $data[] = $row;
     }
 }

// Encode data as JSON and echo it
 echo json_encode($data);

// Close connection
 $conn->close();
 ?> 
 <!-- <?php -->
// header("Access-Control-Allow-Origin: *");
// header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
// header("Access-Control-Allow-Headers: Content-Type");
// // // Database connection parameters
// header("Content-Type:application/json");

// $servername = "sql305.infinityfree.com";
// $username = "if0_35977983";
// $password = "R8IfzKEDKHC1h3t";
// $dbname = "if0_35977983_weather_details";

// $conn = new mysqli("$servername", "$username", "$password", "$dbname");

// if ($conn->connect_error) { 
//     die("Connection failed: " . $conn->connect_error);
// }

// $city = isset($_GET['cityname']) ? $_GET['cityname'] : 'london';
// $startDate = date('Y-m-d', strtotime('-7 days'));
// $endDate = date('Y-m-d');

// $sql = "SELECT * FROM weather_details WHERE city = '$city' AND date BETWEEN '$startDate' AND '$endDate' And date != CURDATE()"; 
// $result = $conn -> query($sql);

// if($result) {
//     if (mysqli_num_rows($result) > 0) {
//         $rows = [];
//         while($row = mysqli_fetch_array($result)) {
//             $rows[] = $row;
//         }
//     } else {
//         echo "No Records";
//     }
// } else {
//     echo "ERROR: Could not able to execute. "
//                                 .mysqli_error($conn);
// }

// // echo json_encode(['results' => $rows]);

// echo json_encode($rows);

// mysqli_close($conn);

<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
// // Database connection parameters
header("Content-Type:application/json");

$servername = "sql305.infinityfree.com";
$username = "if0_35977983";
$password = "R8IfzKEDKHC1h3t";
$dbname = "if0_35977983_weather_details";

$conn = new mysqli("$servername", "$username", "$password", "$dbname");


if ($conn->connect_error) { 
      die("Connection failed: " . $conn->connect_error);
}

$city = isset($_GET['cityname']) ? $_GET['cityname'] : 'london';
$startDate = date('Y-m-d', strtotime('-7 days'));
$endDate = date('Y-m-d');

$sql = "SELECT * FROM weather_details WHERE city = '$city' AND date BETWEEN '$startDate' AND '$endDate' And date != CURDATE()"; 
$result = $conn -> query($sql);

if($result) {
    if (mysqli_num_rows($result) > 0) {
        $rows = [];
        while($row = mysqli_fetch_array($result)) {
            $rows[] = $row;
        }
    } else {
        echo "No Records";
    }
} else {
    echo "ERROR: Could not able to execute. "
                                .mysqli_error($conn);
}

// echo json_encode(['results' => $rows]);

echo json_encode($rows);

mysqli_close($conn);

?>