// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract GradeStorage {
    address public admin;

    constructor() {
        admin = msg.sender;
    }

    struct Grade {
        string studentId;
        string subject;
        uint8 score;
        uint256 timestamp;
    }

    // hash(studentId + subject) => Grade
    mapping(bytes32 => Grade) private grades;

    event GradeRecorded(
        string studentId,
        string subject,
        uint8 score,
        uint256 timestamp
    );

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can record grades");
        _;
    }

    function recordGrade(
        string memory _studentId,
        string memory _subject,
        uint8 _score
    ) public onlyAdmin {
        require(_score <= 100, "Invalid score");

        bytes32 gradeKey = keccak256(
            abi.encodePacked(_studentId, _subject)
        );

        require(
            grades[gradeKey].timestamp == 0,
            "Grade already exists"
        );

        grades[gradeKey] = Grade(
            _studentId,
            _subject,
            _score,
            block.timestamp
        );

        emit GradeRecorded(
            _studentId,
            _subject,
            _score,
            block.timestamp
        );
    }

    function getGrade(
        string memory _studentId,
        string memory _subject
    ) public view returns (Grade memory) {
        bytes32 gradeKey = keccak256(
            abi.encodePacked(_studentId, _subject)
        );

        require(
            grades[gradeKey].timestamp != 0,
            "Grade not found"
        );

        return grades[gradeKey];
    }
}
