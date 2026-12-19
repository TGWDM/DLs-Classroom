import styles from '../css/Classroom.module.css';
import backArrow from '../assets/Back Arrow.svg';
import stdDefIcon from '../assets/Student default Icon.svg';
import teachDesk from '../assets/Teacher Desk.svg';
import { Link } from 'react-router'
import ActBtn from '../components/ActBtn';
import { useEffect, useState } from 'react';
import { studentService } from '../services/studentService';
import type { Student } from '../types/Student';
import AddAStudentOverlay from '../overlays/AddStudentOverlay';
import StdComp from '../components/StdComp';


function Classroom() {
	const [students, setStudents] = useState<Student[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [showOverlay, setShowOverlay] = useState(false);

	const displayStudents = async () => {
		try {
			setLoading(true);
			const data = await studentService.getAll();
			setStudents(data);
			setError(null);
		} catch (err) {
			setError('Could not load students');
			console.error(err);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		displayStudents();
	}, []);

	const renderStudents = () => {
		if (loading) return <div>Loading students…</div>;
		if (error) return <div>{error}</div>;
		if (students.length === 0) return <div>No Student added to class yet</div>;
		return students.map((s, idx, stds) => (
				<StdComp fName={s.firstName} lName={s.lastName}></StdComp>
			)
		);
	}



	return (
		<div className={styles.classroom}>
			<div className={styles.classroomHeader}>
				<Link to='/' className={styles.backArrowLink} data-testid="backArrowLink">
					<img src={backArrow} className={styles.backArrowIcon} alt="" />
				</Link>
				<div className={styles.classroomTitle}>DL's Class</div>
				<ActBtn
					label='Add a Student'
					onClick={() => setShowOverlay(true)}
					className={styles.addStudentBtn}
					fontSize={20}
				/>

			</div>
			<div className={styles.studentsArea}>
				{showOverlay && (
					<AddAStudentOverlay onClose={() => setShowOverlay(false)} />
				)}

				{!showOverlay && (
					<div className={styles.studentGrid}>
						{renderStudents()}
					</div>
				)}
			</div>
			<div className={styles.teacherArea}>
				<div className={styles.teacherWrapper}>
					<div className={styles.teacherIconWrapper} data-testid="teacherIconWrapper">
						<img src={stdDefIcon} className={styles.teacherIcon} alt="teacherIcon" />
						<img src={teachDesk} className={styles.teacherDeskIcon} alt="teacherDesk" />
						<div className={styles.teacherName} data-testid="teacherName">Teacher</div>
					</div>
				</div>
			</div>
		</div>);
};

export default Classroom;
