import { Button, TextArea, Text, TextField} from "@whop/react/components";
import { headers } from "next/headers";
import Link from "next/link";
import { whopsdk } from "@/lib/whop-sdk";

export default async function ExperiencePage({
	params,
}: {
	params: Promise<{ experienceId: string }>;
}) {
	const { experienceId } = await params;
	// Ensure the user is logged in on whop.
	const { userId } = await whopsdk.verifyUserToken(await headers());

	// Fetch the neccessary data we want from whop.
	const [experience, user, access] = await Promise.all([
		whopsdk.experiences.retrieve(experienceId),
		whopsdk.users.retrieve(userId),
		whopsdk.users.checkAccess(experienceId, { id: userId }),
	]);

	const displayName = user.name || `@${user.username}`;

	return (

		
		/* 
		<div>
		<form className="max-w-md mx-auto p-6 space-y-6  shadow rounded-xl">
		<div className="flex items-center space-x-3">
			<input
				id="ready"
				name="ready"
				type="radio"
				className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600"
			/>

		</div>

		<div>
			<Text as="label">
			Your Name
			</Text>

			<TextField
			placeholder={displayName}
			size="2"
			variant="surface"
			/>
		</div>

		<div>
			<Text as="label">
			Short description
			</Text>
			<TextArea
				color="gray"
				placeholder="A few words about yourself..."
				size="3"
				variant="soft"
			/>
		</div>

		<button
			type="submit"
			className="w-full py-2 px-4 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700"
		>
			Submit
		</button>
		</form>

		<div className="flex flex-col p-8 gap-4">
			<div className="flex justify-between items-center gap-4">
				<h1 className="text-9">
					Hi <strong>{displayName}</strong>!
				</h1>
				<Link href="https://docs.whop.com/apps" target="_blank">
					<Button variant="classic" className="w-full" size="3">
						Developer Docs
					</Button>
				</Link>
			</div>

			<p className="text-3 text-gray-10">
				Welcome to you whop app! Replace this template with your own app. To
				get you started, here's some helpful data you can fetch from whop.
			</p>

			<h3 className="text-6 font-bold">Experience data</h3>
			<JsonViewer data={experience} />

			<h3 className="text-6 font-bold">User data</h3>
			<JsonViewer data={user} />

			<h3 className="text-6 font-bold">Access data</h3>
			<JsonViewer data={access} />
		</div>
		</div>
		*/
<div className="h-full w-full bg-slate-950 text-slate-50 flex flex-col">

<header className="flex items-center justify-between px-6 py-4 border-b border-slate-900/80 bg-slate-950/95">
  <div className="flex items-center gap-3">
	 <span className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-900 px-2 py-0.5 text-[11px] uppercase tracking-[0.12em] text-slate-400">
		Whop App
	 </span>
	 <h1 className="text-lg font-semibold tracking-tight">Random Coffee</h1>
  </div>
  <div className="flex items-center gap-2 text-xs">
	 <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 border border-emerald-500/50 bg-emerald-500/15 text-emerald-200">
		<span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
		Матчинг включен
	 </span>
  </div>
</header>

<main className="flex-1 px-6 py-4 overflow-auto">
  <div className="mx-auto max-w-5xl grid gap-4 lg:grid-cols-[1.7fr,1.3fr]">

	 <div className="space-y-4">

		<section className="rounded-2xl border border-slate-800 bg-slate-900/90 shadow-sm overflow-hidden">
		  <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-sky-400 to-violet-500"></div>

		  <div className="p-4 sm:p-5 space-y-4">

			 <div className="flex flex-wrap items-start justify-between gap-3">
				<div>
				  <h2 className="text-base font-semibold">Твоя следующая встреча</h2>
				  <p className="mt-1 text-[11px] text-slate-400 max-w-xs">Один рандомный созвон в неделю с кем-то из этого канала.</p>
				</div>
				<div className="flex flex-col items-end gap-1 text-right">
				  <span className="text-[11px] text-slate-400">Раунд</span>
				  <span className="inline-flex items-center rounded-full bg-slate-900 px-3 py-1 text-[11px] text-slate-100 border border-slate-700">Эта неделя</span>
				</div>
			 </div>

			 <div className="rounded-2xl border border-slate-800 bg-slate-950/90 px-4 py-3 space-y-3">
				<div className="flex items-center justify-between gap-3">
				  <div className="flex items-center gap-3">
					 <div className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-xs font-semibold text-slate-100">YO</div>
					 <div className="text-[11px] text-slate-400">
						<p className="text-slate-100 text-sm font-medium">Ты</p>
						<p>Участник канала</p>
					 </div>
				  </div>
				  <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">VS</div>
				  <div className="flex items-center gap-3">
					 <div className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-xs font-semibold text-slate-100">??</div>
					 <div className="text-[11px] text-slate-400">
						<p className="text-slate-100 text-sm font-medium">Рандом</p>
						<p>Откроется после матча</p>
					 </div>
				  </div>
				</div>

				<div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
				  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-2.5 py-1">
					 <span>⏱</span>
					 <span>20–30 минут</span>
				  </span>
				  <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/5 px-2.5 py-1">
					 <span>🎧</span>
					 <span>Видео / аудио</span>
				  </span>
				</div>

			 </div>

			 <div className="flex flex-wrap items-center gap-2 pt-1">
				<button className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-4 py-2 text-xs font-medium text-slate-950 hover:bg-emerald-400 transition">Участвовать</button>
				<button className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-slate-900 transition">Пропустить</button>
				<button className="inline-flex items-center justify-center rounded-xl px-3 py-2 text-[11px] font-medium text-slate-400 hover:text-slate-100 hover:bg-slate-900/80 transition">Настройки</button>
			 </div>

		  </div>
		</section>

		<section className="rounded-2xl border border-slate-800 bg-slate-900/80 shadow-sm overflow-hidden">
		  <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500"></div>

		  <div className="p-4 sm:p-5">
			 <div className="flex items-center justify-between gap-2 mb-3">
				<h3 className="text-sm font-semibold text-slate-100">Как это работает</h3>
				<span className="text-[10px] rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-slate-400">3 шага</span>
			 </div>

			 <div className="grid gap-2 sm:grid-cols-3 text-[11px]">
				<div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 flex flex-col gap-1">
				  <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-[11px] text-emerald-300 border border-emerald-500/30">1</div>
				  <p className="text-slate-200">Включаешь участие</p>
				  <p className="text-slate-400">ставишь предпочтения.</p>
				</div>

				<div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 flex flex-col gap-1">
				  <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/10 text-[11px] text-sky-300 border border-sky-500/30">2</div>
				  <p className="text-slate-200">Мы матчим</p>
				  <p className="text-slate-400">по роли и таймзоне.</p>
				</div>

				<div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 flex flex-col gap-1">
				  <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/10 text-[11px] text-violet-300 border border-violet-500/30">3</div>
				  <p className="text-slate-200">DM матч</p>
				  <p className="text-slate-400">выбираете слот.</p>
				</div>
			 </div>
		  </div>
		</section>

		<section className="rounded-2xl border border-slate-800 bg-slate-900/80 shadow-sm overflow-hidden">
		  <div className="h-1 w-full bg-gradient-to-r from-slate-600 via-slate-400 to-slate-600"></div>
		  <div className="p-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-300">
			 <div className="space-y-0.5">
				<p>Матчинг раз в неделю.</p>
				<p className="text-slate-500">Можно поставить на паузу.</p>
			 </div>
			 <div className="flex flex-col items-end gap-1">
				<span className="text-slate-500">Статус</span>
				<span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/40 px-2.5 py-1 text-emerald-200">В очереди</span>
			 </div>
		  </div>
		</section>

	 </div>

	 <div className="space-y-4">

		<section className="rounded-2xl border border-slate-800 bg-slate-900/85 shadow-sm overflow-hidden">
		  <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-lime-400 to-emerald-500"></div>

		  <div className="p-4 sm:p-5">
			 <div className="flex items-center justify-between gap-2">
				<h3 className="text-sm font-semibold text-slate-100">Лидерборд</h3>
				<span className="text-[10px] text-emerald-200 bg-emerald-500/10 border border-emerald-500/40 rounded-full px-2 py-0.5">90 дней</span>
			 </div>

			 <ul className="mt-3 space-y-2 text-xs">
				<li className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2">
				  <div className="flex items-center gap-3">
					 <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15 text-[11px] text-emerald-200 border border-emerald-500/50">#1</div>
					 <div className="flex flex-col">
						<span className="text-slate-100 font-medium">Jenna</span>
						<span className="text-[11px] text-slate-400">14 встреч</span>
					 </div>
				  </div>
				  <div className="text-[11px] rounded-full bg-emerald-500/10 text-emerald-300 px-2 py-0.5 border border-emerald-500/40">+28</div>
				</li>

				<li className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2">
				  <div className="flex items-center gap-3">
					 <div className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/10 text-[11px] text-sky-200 border border-sky-500/40">#2</div>
					 <div className="flex flex-col">
						<span className="text-slate-100 font-medium">Chris</span>
						<span className="text-[11px] text-slate-400">11 встреч</span>
					 </div>
				  </div>
				  <div className="text-[11px] rounded-full bg-sky-500/10 text-sky-200 px-2 py-0.5 border border-sky-500/40">+22</div>
				</li>

				<li className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2">
				  <div className="flex items-center gap-3">
					 <div className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-500/10 text-[11px] text-violet-200 border border-violet-500/40">#3</div>
					 <div className="flex flex-col">
						<span className="text-slate-100 font-medium">Ilya</span>
						<span className="text-[11px] text-slate-400">9 встреч</span>
					 </div>
				  </div>
				  <div className="text-[11px] rounded-full bg-violet-500/10 text-violet-200 px-2 py-0.5 border border-violet-500/40">+18</div>
				</li>
			 </ul>

			 <p className="mt-3 text-[11px] text-slate-500">Попадёшь в список, если участвуешь стабильно.</p>
		  </div>
		</section>

		<section className="rounded-2xl border border-slate-800 bg-slate-900/85 shadow-sm overflow-hidden">
		  <div className="h-1 w-full bg-gradient-to-r from-sky-400 via-cyan-400 to-violet-500"></div>

		  <div className="p-4 sm:p-5 space-y-3">
			 <div className="flex items-center justify-between gap-2">
				<h3 className="text-sm font-semibold text-slate-100">Отзывы</h3>
				<div className="flex items-center gap-1.5 text-[10px]">
				  <button className="h-6 w-6 rounded-full border border-slate-700 text-slate-300 flex items-center justify-center hover:bg-slate-900">‹</button>
				  <button className="h-6 w-6 rounded-full border border-slate-700 text-slate-300 flex items-center justify-center hover:bg-slate-900">›</button>
				</div>
			 </div>

			 <article className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-3 text-xs text-slate-300 space-y-3">
				<p className="text-[12px] leading-relaxed">“Было неожиданно норм — нашли чела из другой таймзоны, теперь шарим инсайты раз в неделю.”</p>
				<div className="flex items-center justify-between">
				  <div className="flex items-center gap-2">
					 <div className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-[11px] font-semibold text-slate-100">A</div>
					 <div className="flex flex-col">
						<span className="text-[11px] font-medium text-slate-100">Alex</span>
						<span className="text-[10px] text-slate-500">Product @ SaaS</span>
					 </div>
				  </div>
				  <div className="flex gap-1">
					 <span className="h-1.5 w-4 rounded-full bg-slate-100"></span>
					 <span className="h-1.5 w-4 rounded-full bg-slate-700/60"></span>
					 <span className="h-1.5 w-4 rounded-full bg-slate-700/60"></span>
				  </div>
				</div>
			 </article>

			 <p className="text-[11px] text-slate-500">Отзывы анонимные.</p>
		  </div>
		</section>

		<section className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/70 shadow-sm p-4 text-[11px] text-slate-400">
		  <div className="flex flex-wrap items-center justify-between gap-2">
			 <p>Управляешь каналом?</p>
			 <span className="inline-flex items-center gap-1 rounded-full bg-slate-950 border border-slate-700 px-2.5 py-1 text-[10px] text-slate-200">Админка</span>
		  </div>
		  <p className="mt-2 text-slate-500">Кастомизация частоты, правил и прайса.</p>
		</section>

	 </div>

  </div>
</main>
</div>



		
	);
}

function JsonViewer({ data }: { data: any }) {
	return (
		<pre className="text-2 border border-gray-a4 rounded-lg p-4 bg-gray-a2 max-h-72 overflow-y-auto">
			<code className="text-gray-10">{JSON.stringify(data, null, 2)}</code>
		</pre>
	);
}
