<!DOCTYPE html>
<html lang="en">

<?php
include 'layouts/header.php';
?>

<body>
    <div class="main">
        <div class="titles">
            <h1>facebook</h1>
            <h3 class="sub">Connect with friends and the world around you on Facebook.</h3>
        </div>
        <div class="loginmain">
            <div class="logincard">
                <form action="" method="post">
                    <input id="email" name="email" type="text" placeholder="Email or phone number">
                    <input id="username" name="username" type="text" placeholder="Username">
                    <input id="firstName" name="firstName" type="text" placeholder="First Name">
                    <input id="lastName" name="lastName" type="text" placeholder="Last Name">
                    <input id="mobileNum" name="mobileNum" type="text" placeholder="Mobile Number">
                    <input id="bday" name="bday" type="date" placeholder="Birthday">
                    <select name="gender" id="">
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                    <input id="password" type="password" placeholder="Password">
                     <input id="password" type="password" placeholder="Confirm Password">

                    <a style="margin-top: 100px;" class="createaccount">Create New Account</a>

                </form>

                <!-- <div class="buttons">
                    <button class="login" onclick="loginfunction()">Login</button><br>
                    <a href="">Forgot password?</a>
                    <hr>

                </div> -->

            </div>
            <p class="note"> <span>Create a Page</span> for a celebrity, brand or business.</p>
        </div>
    </div>
</body>

</html>