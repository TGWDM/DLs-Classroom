import stdIcon from '../assets/Student default Icon.svg'

interface StdCompProps {
	fName: string;
	lName: string;
	iconUrl?: string;
	height?: number;
	maxWidth?: number;
	style?: {}
}

export default function StdComp({
	fName,
	lName,
	iconUrl = stdIcon,
	height = 75,
	maxWidth = 100,
	style
}: StdCompProps) {
	return (
		<div style={{
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			whiteSpace: 'nowrap',
		}}>
			<div style={{ width: 100, maxWidth: 100, display: 'flex', justifyContent: 'center' }}
				data-testid="student-Icon-Wrapper">
				<img
					src={iconUrl}
					alt="student-Icon"
					style={{ height: `${height}px`, maxWidth: `${maxWidth}%`, ...style }}
				/>
			</div>
			<div style={{ fontSize: 18 }}>
				{fName}, {lName}
			</div>
		</div>
	);
}