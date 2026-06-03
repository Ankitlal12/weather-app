
<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
// Database connection parameters
header("Content-Type:application/json");


// $servername = "sql305.infinityfree.com";
// $username = "if0_35977983";
// $password = "R8IfzKEDKHC1h3t";
// $dbname = "if0_35977983_weather_details";


// // Create a connection
// $conn = new mysqli("$servername", "$username", "$password", "$dbname");

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
$cityname = isset($_GET['cityname']) ? $cityname : 'london';
$api_data = file_get_contents('https://api.openweathermap.org/data/2.5/weather?q='.$cityname.'&appid=3441aa8597899d57213080d465477264&&units=metric');

if($api_data){
    $json_data = json_decode($api_data,true);
    $temperature = $json_data['main']['temp'];
    $windspeed = $json_data['wind']['speed'];
    $date = date('Y-m-d', $json_data['dt']);
    $humidity = $json_data['main']['humidity'];

    $check = "SELECT * FROM weather_details WHERE city = '$cityname' AND date = CURDATE()";
    $result = mysqli_query($conn, $check);

    if($result !== false){
        if(mysqli_num_rows($result) > 0){
            $sql = "UPDATE weather_details SET temperature = '".$temperature."',
            windspeed = '".$windspeed."',
            humidity = '".$humidity."' WHERE city = '$cityname' AND date = CURDATE()";
            if($conn->query($sql) === TRUE){
                echo "Record updated successfully";
            }else{
                echo "Error: " .$conn->error;
            }
        }else{
            $sql = "INSERT INTO weather_details(id, city, temperature, date, windspeed, humidity) VALUES
            (NULL, '".$cityname."', '".$temperature."', '".$date."', '".$windspeed."', '".$humidity."')";
            if($conn->query($sql) === TRUE){
                echo "Record inserted successfully";
            }else{
                echo "Error: " .$conn->error;
            }
        }
        mysqli_close($conn);

    }else{
        echo "Error executing query: " . mysqli_error($conn);
    }

}else{
    echo "API not working";
}

?>

<!-- <?php -->
// header("Access-Control-Allow-Origin: *");
// header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
// header("Access-Control-Allow-Headers: Content-Type");
// // Database connection parameters
// header("Content-Type:application/json");


// $servername = "sql305.infinityfree.com";
// $username = "if0_35977983";
// $password = "R8IfzKEDKHC1h3t";
// $dbname = "if0_35977983_weather_details";


// // Create a connection
// $conn = new mysqli("$servername", "$username", "$password", "$dbname");

// // Check connection
// if ($conn->connect_error) {
//     die("Connection failed: " . $conn->connect_error);
// }

// $cityname = isset($_GET['cityname']) ? $cityname : 'london';
// $api_data = file_get_contents('https://api.openweathermap.org/data/2.5/weather?q='.$cityname.'&appid=3441aa8597899d57213080d465477264&&units=metric');

// if($api_data){
//     $json_data = json_decode($api_data,true);
//     $temperature = $json_data['main']['temp'];
//     $windspeed = $json_data['wind']['speed'];
//     $date = date('Y-m-d', $json_data['dt']);
//     $humidity = $json_data['main']['humidity'];

//     $check = "SELECT * FROM weather_details WHERE city = '$cityname' AND date = CURDATE()";
//     $result = mysqli_query($conn, $check);

//     if($result !== false){
//         if(mysqli_num_rows($result) > 0){
//             $sql = "UPDATE weather_details SET temperature = '".$temperature."',
//             windspeed = '".$windspeed."',
//             humidity = '".$humidity."' WHERE city = '$cityname' AND date = CURDATE()";
//             if($conn->query($sql) === TRUE){
//                 echo "Record updated successfully";
//             }else{
//                 echo "Error: " .$conn->error;
//             }
//         }else{
//             $sql = "INSERT INTO weather_details(id, city, temperature, date, windspeed, humidity) VALUES
//             (NULL, '".$cityname."', '".$temperature."', '".$date."', '".$windspeed."', '".$humidity."')";
//             if($conn->query($sql) === TRUE){
//                 echo "Record inserted successfully";
//             }else{
//                 echo "Error: " .$conn->error;
//             }
//         }
//         mysqli_close($conn);

//     }else{
//         echo "Error executing query: " . mysqli_error($conn);
//     }

// }else{
//     echo "API not working"; 
// } 

// ?>
 
