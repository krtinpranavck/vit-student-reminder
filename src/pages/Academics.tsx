import React from 'react';
import { motion } from 'motion/react';
import { useAcademics } from '../context/AcademicsContext';
import { BookOpen, Calendar as CalendarIcon } from '../components/Icons';
import { format, isAfter, parseISO } from 'date-fns';
import { Link } from 'react-router-dom';

const Academics = () => {
  const { schedule } = useAcademics();

  const subjectsData = [
    { name: 'Digital Electronics', attendance: 85, status: 'Safe' },
    { name: 'Data Structures', attendance: 72, status: 'Warning' },
    { name: 'Microprocessors', attendance: 92, status: 'Safe' },
    { name: 'Software Engineering', attendance: 88, status: 'Safe' },
  ];

  const subjects = subjectsData.map(sub => {
    const nextMilestone = schedule
      .filter(item => item.subject === sub.name && isAfter(parseISO(item.date), new Date()))
      .sort((a, b) => parseISO(a.date).getTime() - parseISO(b.date).getTime())[0];

    return {
      ...sub,
      nextExam: nextMilestone ? `${nextMilestone.type} - ${format(parseISO(nextMilestone.date), 'dd MMM')}` : 'No upcoming exams'
    };
  });

  const sortedSchedule = [...schedule].sort((a, b) => parseISO(a.date).getTime() - parseISO(b.date).getTime());

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-5xl font-display font-bold mb-2">Academics</h1>
        <p className="text-white/40 font-light">Track your attendance and academic schedule.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {subjects.map((sub, i) => (
          <Link key={i} to={`/academics/${sub.name}`} className="block">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl border-white/10 group hover:border-vit-gold/50 transition-all active:scale-[0.98]"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center">
                  <BookOpen className="text-vit-gold" size={24} />
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest ${sub.status === 'Safe' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-red-400/10 text-red-400'}`}>
                  {sub.status}
                </div>
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-6 group-hover:text-vit-gold transition-colors">{sub.name}</h3>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Attendance</span>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-display font-bold">{sub.attendance}%</span>
                    <div className="w-full h-1 bg-white/10 rounded-full mb-2 overflow-hidden">
                      <div className="h-full bg-vit-gold" style={{ width: `${sub.attendance}%` }} />
                    </div>
                  </div>
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Next Milestone</span>
                  <div className="text-lg font-medium">{sub.nextExam}</div>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      <section className="glass p-12 rounded-3xl border-white/10">
        <h2 className="text-3xl font-display font-bold mb-8">Exam Timetable</h2>
        <div className="space-y-4">
          {sortedSchedule.length > 0 ? (
            sortedSchedule.map((exam, i) => (
              <div key={i} className="flex items-center gap-8 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                <div className="w-16 text-center">
                  <div className="text-lg font-bold">{format(parseISO(exam.date), 'dd')}</div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40">{format(parseISO(exam.date), 'MMM')}</div>
                </div>
                <div className="flex-1">
                  <div className="text-xl font-display font-semibold">{exam.subject}</div>
                  <div className="text-sm text-white/40">{format(parseISO(exam.date), 'hh:mm a')} • {exam.type}</div>
                </div>
                <div className="glass px-4 py-2 rounded-xl text-xs font-mono text-white/60">Venue: SJT 405</div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-white/40">No exams scheduled.</div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Academics;
