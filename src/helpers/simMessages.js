class simMessages {
    static get_success_message(type) {
        const message = {
            Details: 'Success.',
            SubType: type,
            Type: 'ACK',
        }
        return JSON.stringify(message)
    }

    static get_sim_command(type) {
        const message = {
            SubType: type,
            Type: 'SimCommand',
        }
        return JSON.stringify(message)
    }

    static get_handshake_message(step) {
        let message
        if (step == 1) {
            message = {
                Challenge: 'gQW3om37uK4OOU4FXQH9GWgljxOrNcL5MvubVHAtQC0x6Z1AwJTgAIKyamJJMzm9',
                E6Version: '2, 0, 0, 0',
                ProtocolVersion: '1.0.0.5',
                RequiredProtocolVersion: '1.0.0.0',
                Type: 'Handshake',
            }
        } else {
            message = {
                Success: 'true',
                Type: 'Authentication',
            }
        }

        return JSON.stringify(message)
    }

    static get_shot_complete_message(ballData = {}, clubData = {}) {
        // GSPro's Open Connect API does not send back a simulated shot result (carry/total
        // distance, apex, deviation, ball location), so those fields are left at neutral/zero
        // values instead of being invented. Only the ball/club data actually measured for this
        // shot is echoed back to the R10/Garmin app.
        const message = {
            Details: {
                Apex: 0,
                BallData: {
                    BackSpin: ballData.BackSpin ?? 0,
                    BallSpeed: ballData.BallSpeed ?? 0,
                    LaunchAngle: ballData.LaunchAngle ?? 0,
                    LaunchDirection: ballData.LaunchDirection ?? 0,
                    SideSpin: ballData.SideSpin ?? 0,
                    SpinAxis: ballData.SpinAxis ?? 0,
                    TotalSpin: ballData.TotalSpin ?? 0,
                },
                BallInHole: false,
                BallLocation: 'Fairway',
                CarryDeviationAngle: 0,
                CarryDeviationFeet: 0,
                CarryDistance: 0,
                ClubData: {
                    ClubAngleFace: clubData.ClubAngleFace ?? 0,
                    ClubAnglePath: clubData.ClubAnglePath ?? 0,
                    ClubHeadSpeed: clubData.ClubHeadSpeed ?? 0,
                    ClubType: clubData.ClubType ?? '',
                },
                DistanceToPin: 0,
                TotalDeviationAngle: 0,
                TotalDeviationFeet: 0,
                TotalDistance: 0,
            },
            SubType: 'ShotComplete',
            Type: 'SimCommand',
        }
        return JSON.stringify(message)
    }
}

module.exports = simMessages
