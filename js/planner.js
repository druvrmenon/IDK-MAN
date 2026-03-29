// Study Plan Generator
// Distributes JEE topics across available days based on difficulty and subject strength
const Planner = {
    generate(data) {
        const examDate = data.exam.date;
        const startDate = data.exam.startDate || Utils.getTodayStr();
        const totalDays = Utils.daysBetween(startDate, examDate);
        
        if (totalDays <= 0) return [];

        // Gather all topics with priority scores
        const allTopics = [];
        for (const subKey of Object.keys(JEE_SYLLABUS)) {
            const subject = JEE_SYLLABUS[subKey];
            const strength = data.subjects[subKey]?.strength || 'decent';
            const strengthMultiplier = strength === 'weak' ? 1.5 : strength === 'decent' ? 1.0 : 0.7;

            for (const ch of subject.chapters) {
                const diffMultiplier = ch.difficulty === 'hard' ? 1.4 : ch.difficulty === 'medium' ? 1.0 : 0.7;
                allTopics.push({
                    ...ch,
                    subject: subKey,
                    subjectName: subject.name,
                    subjectIcon: subject.icon,
                    subjectColor: subject.color,
                    priority: ch.weight * diffMultiplier * strengthMultiplier,
                });
            }
        }

        // Sort by priority (highest first = study these earlier)
        allTopics.sort((a, b) => b.priority - a.priority);

        // Reserve last day for revision
        const studyDays = totalDays - 1;
        if (studyDays <= 0) {
            // If only 1 day, cram everything
            return this.buildPlan(allTopics, startDate, 1, examDate);
        }

        // Distribute topics across days
        const topicsPerDay = Math.ceil(allTopics.length / studyDays);
        const plan = [];

        for (let dayIdx = 0; dayIdx < studyDays; dayIdx++) {
            const dateStr = Utils.addDays(startDate, dayIdx);
            const dayTopics = allTopics.slice(dayIdx * topicsPerDay, (dayIdx + 1) * topicsPerDay);
            
            if (dayTopics.length === 0) continue;

            // Mix subjects in a day for variety
            dayTopics.sort((a, b) => {
                if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
                return 0;
            });

            const tasks = dayTopics.map((topic, idx) => ({
                id: `task_${dateStr}_${idx}`,
                topicId: topic.id,
                topicName: topic.name,
                subject: topic.subject,
                subjectName: topic.subjectName,
                subjectIcon: topic.subjectIcon,
                subjectColor: topic.subjectColor,
                difficulty: topic.difficulty,
                type: 'study',
                priority: topic.priority,
            }));

            // Add revision task if day > 2 (revise previous day's hardest topics)
            if (dayIdx >= 2) {
                const prevDayPlan = plan[dayIdx - 2];
                if (prevDayPlan && prevDayPlan.tasks.length > 0) {
                    const revisionTopic = prevDayPlan.tasks.find(t => t.difficulty === 'hard') || prevDayPlan.tasks[0];
                    tasks.push({
                        id: `rev_${dateStr}_${revisionTopic.topicId}`,
                        topicId: revisionTopic.topicId,
                        topicName: `✏️ Revise: ${revisionTopic.topicName}`,
                        subject: revisionTopic.subject,
                        subjectName: revisionTopic.subjectName,
                        subjectIcon: revisionTopic.subjectIcon,
                        subjectColor: revisionTopic.subjectColor,
                        difficulty: revisionTopic.difficulty,
                        type: 'revision',
                        priority: revisionTopic.priority * 0.5,
                    });
                }
            }

            plan.push({
                date: dateStr,
                dayNumber: dayIdx + 1,
                tasks: tasks,
            });
        }

        // Final day: Full revision day
        const lastDate = Utils.addDays(startDate, studyDays);
        if (lastDate <= examDate) {
            const hardTopics = allTopics.filter(t => t.difficulty === 'hard').slice(0, 10);
            plan.push({
                date: lastDate,
                dayNumber: studyDays + 1,
                tasks: hardTopics.map((topic, idx) => ({
                    id: `final_rev_${idx}`,
                    topicId: topic.id,
                    topicName: `📌 Final Revision: ${topic.name}`,
                    subject: topic.subject,
                    subjectName: topic.subjectName,
                    subjectIcon: topic.subjectIcon,
                    subjectColor: topic.subjectColor,
                    difficulty: topic.difficulty,
                    type: 'final-revision',
                    priority: topic.priority,
                })),
            });
        }

        return plan;
    },

    buildPlan(topics, startDate, days, examDate) {
        const plan = [];
        const perDay = Math.ceil(topics.length / days);
        for (let i = 0; i < days; i++) {
            const dateStr = Utils.addDays(startDate, i);
            const dayTopics = topics.slice(i * perDay, (i + 1) * perDay);
            plan.push({
                date: dateStr,
                dayNumber: i + 1,
                tasks: dayTopics.map((t, idx) => ({
                    id: `task_${dateStr}_${idx}`,
                    topicId: t.id,
                    topicName: t.name,
                    subject: t.subject,
                    subjectName: t.subjectName,
                    subjectIcon: t.subjectIcon,
                    subjectColor: t.subjectColor,
                    difficulty: t.difficulty,
                    type: 'study',
                    priority: t.priority,
                })),
            });
        }
        return plan;
    },

    getDayPlan(plan, dateStr) {
        return plan.find(p => p.date === dateStr) || null;
    },

    getTasksForDate(plan, dateStr) {
        const day = this.getDayPlan(plan, dateStr);
        return day ? day.tasks : [];
    },
};
