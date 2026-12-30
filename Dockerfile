FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --include=dev
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
ARG DS_DEPLOYMENT=preview
ARG DS_HOSTING_LABEL=""
ARG NEXT_PUBLIC_STUDIO_ORIGIN=https://dsstudioweb.fr
ARG NEXT_PUBLIC_DEMO_ORIGIN=https://portfolioartist-eosin.vercel.app
ARG NEXT_PUBLIC_CONTACT_EMAIL=""
ARG CONTACT_MODE=disabled
RUN node scripts/standalone.mjs prepare && npm run build

FROM node:24-bookworm-slim AS web
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build /app/lib/parcours.mjs ./lib/
COPY --from=build /app/lib/contact/server.mjs ./lib/contact/
COPY --from=build /app/scripts/standalone.mjs ./scripts/
COPY --from=build /app/studio-build.json ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD ["node", "-e", "fetch('http://127.0.0.1:3000/robots.txt',{redirect:'error'}).then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]
CMD ["node", "scripts/standalone.mjs"]
